# VPS setup

First-time setup of a new VPS for this site, from a fresh server to the first deploy from GitHub. Do this once. After that, every push to `main` deploys by itself.

What runs on the VPS:

- **Docker** runs the site. GitHub builds the image and copies it over SSH, so the VPS never builds anything and needs no source code. Docker restarts the site if it crashes and when the server reboots, so PM2 is not needed.
- **Nginx** receives visitors on ports 80 and 443 and passes requests to the site on `127.0.0.1:3000`.
- **Certbot** gets and renews the free HTTPS certificate.

The commands are for Ubuntu 22.04 or 24.04 and assume you are logged in as `root`. If you log in as a user with `sudo`, run `sudo -i` first. On Debian, replace `ubuntu` with `debian` in the two Docker URLs in step 3.

## 1. Before you start

- Point your domain at the VPS. At your DNS provider, add an `A` record for `example.com` and one for `www.example.com`, both set to the VPS IP address. HTTPS in step 8 fails until these resolve.
- Keep the VPS IP address and your domain at hand. This guide writes them as `YOUR_VPS_IP` and `example.com`.

## 2. Update the system

```bash
apt update && apt upgrade -y
apt install -y ca-certificates curl ufw openssl
```

If the VPS has 1 GB of memory or less, add 2 GB of swap so a busy moment does not stop the site:

```bash
fallocate -l 2G /swapfile && chmod 600 /swapfile
mkswap /swapfile && swapon /swapfile
echo '/swapfile none swap sw 0 0' >> /etc/fstab
```

## 3. Install Docker

```bash
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
chmod a+r /etc/apt/keyrings/docker.asc
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" > /etc/apt/sources.list.d/docker.list
apt update
apt install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

Limit the size of container logs. Without this, logs grow until the disk is full:

```bash
cat > /etc/docker/daemon.json <<'EOF'
{
  "log-driver": "json-file",
  "log-opts": { "max-size": "10m", "max-file": "3" }
}
EOF
systemctl restart docker
docker compose version
```

The last command must show version 2.21 or newer.

## 4. Firewall

Allow SSH before turning the firewall on, or you lock yourself out. If your SSH port is not 22, use `ufw allow <port>/tcp` instead of `ufw allow OpenSSH`.

```bash
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable
ufw status
```

Docker's published ports bypass `ufw`. That is why step 7 binds the site to `127.0.0.1` only.

## 5. Deploy user and folder

GitHub logs in as this user. Members of the `docker` group have root-level control of the machine, so use this user only for deploys.

```bash
adduser --disabled-password --gecos "" deploy
usermod -aG docker deploy
mkdir -p /var/www/fsolution
chown deploy:deploy /var/www/fsolution
```

## 6. SSH key for GitHub

Create a key pair and let it log in as `deploy`:

```bash
ssh-keygen -t ed25519 -N "" -C github-deploy -f /root/github-deploy
install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
install -m 600 -o deploy -g deploy /root/github-deploy.pub /home/deploy/.ssh/authorized_keys
```

Check that the key works and that `deploy` can use Docker. This prints an empty container list:

```bash
ssh -i /root/github-deploy -o StrictHostKeyChecking=accept-new deploy@localhost docker ps
```

Print the two values GitHub needs in step 9, and copy each one somewhere safe for now:

```bash
cat /root/github-deploy          # private key: copy everything, including the BEGIN and END lines
ssh-keyscan -p 22 YOUR_VPS_IP    # host keys: copy all the lines it prints
```

Use the same address in `ssh-keyscan` that you will put in the `VPS_HOST` secret. If you use a domain there, scan the domain. If your SSH port is not 22, change `-p 22`.

After you have saved the private key in GitHub in step 9, delete it from the VPS:

```bash
rm /root/github-deploy /root/github-deploy.pub
```

## 7. Site settings (`.env`)

This file holds the secrets. It stays on the VPS, and the deploy workflow never changes it. Replace `you@example.com` with your email, then run:

```bash
cat > /var/www/fsolution/.env <<EOF
# Only Nginx on this machine can reach the site.
PORT=127.0.0.1:3000
JWT_SECRET=$(openssl rand -hex 32)
ADMIN_EMAIL=you@example.com
ADMIN_PASSWORD=$(openssl rand -hex 12)
ADMIN_NAME=Site Administrator
SESSION_MINUTES=480
COOKIE_SECURE=true
SEED_ON_FIRST_START=true
EOF
chown deploy:deploy /var/www/fsolution/.env
chmod 600 /var/www/fsolution/.env
grep ADMIN_ /var/www/fsolution/.env
```

The last line shows the admin email and the generated password. Note them for signing in after the first deploy. The site creates the administrator from these values on its first start only, so change the password later in the admin dashboard, not here.

To store uploaded images on Cloudinary instead of the VPS disk, add `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` to this file.

`SITE_URL`, `SITE_NAME`, and `MAX_UPLOAD_MB` do not belong here. They are fixed into the image when GitHub builds it, so they are GitHub variables (step 9).

## 8. Nginx and HTTPS

Set your domain, without `www`, then install Nginx and add the site:

```bash
DOMAIN=example.com

apt install -y nginx
cat > /etc/nginx/sites-available/fsolution <<'EOF'
server {
    listen 80;
    listen [::]:80;
    server_name __DOMAIN__ www.__DOMAIN__;

    # Uploads go up to MAX_UPLOAD_MB (8 MB by default). Nginx refuses bodies over 1 MB unless told otherwise.
    client_max_body_size 10m;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        # Replace the header, never append to it. The site rate-limits by the first address in it,
        # so a visitor must not be able to supply their own.
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Host $host;
    }
}
EOF
sed -i "s/__DOMAIN__/$DOMAIN/g" /etc/nginx/sites-available/fsolution
ln -sf /etc/nginx/sites-available/fsolution /etc/nginx/sites-enabled/fsolution
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl reload nginx
```

Get the HTTPS certificate. Certbot also adds the redirect from `http://` to `https://` and renews the certificate on its own:

```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d "$DOMAIN" -d "www.$DOMAIN" --redirect --agree-tos -m you@example.com
certbot renew --dry-run
```

If you have no `www` record, leave out `-d "www.$DOMAIN"`. Until the first deploy, the site answers `502 Bad Gateway`. That is expected.

## 9. GitHub secrets and variables

In the GitHub repository, open Settings, then Secrets and variables, then Actions.

On the **Secrets** tab, add:

| Secret | Value |
| --- | --- |
| `VPS_HOST` | `YOUR_VPS_IP`, or a domain that points to it |
| `VPS_USER` | `deploy` |
| `VPS_SSH_KEY` | The private key from step 6, including the `BEGIN` and `END` lines |
| `VPS_KNOWN_HOSTS` | The `ssh-keyscan` lines from step 6 |
| `VPS_PORT` | Only if SSH is not on port 22 |

On the **Variables** tab, add:

| Variable | Value |
| --- | --- |
| `SITE_URL` | Required. `https://example.com` |
| `SITE_NAME` | Optional. Default `FutureSolutionAI` |
| `MAX_UPLOAD_MB` | Optional. Default `8`. If you raise it, raise `client_max_body_size` in Nginx too |
| `DEPLOY_PATH` | Optional. Default `/var/www/fsolution` |

To change a variable later, edit it here and run the workflow again. Its value is fixed into the image during the build.

To make deploys wait for approval, create an environment under Settings, then Environments, add required reviewers to it, and add `environment: <its name>` to the `deploy` job in `.github/workflows/deploy.yml`.

Now delete the private key from the VPS, as described at the end of step 6.

## 10. First deploy

Push to `main`, or open the Actions tab, choose **CI/CD**, and click **Run workflow**. The run tests the code, builds the image, copies it to the VPS, and waits until the site is healthy.

When it finishes, check the VPS:

```bash
cd /var/www/fsolution
docker compose ps        # STATUS shows "healthy"
docker compose logs web  # the first start loads the starter content and creates the administrator
```

Open `https://example.com`, then sign in at `https://example.com/admin/login` with the email and password from step 7.

Rollback, logs, and finding the running commit are covered in "Releases and rollback" in the README. To back up the database and uploads, see the Docker section of the README.

## 11. Recommended: turn off password logins

Bots try passwords against every public SSH server. Once you can log in with your own SSH key, turn password logins off. Test your key login in a second terminal before closing the current one, or you can lock yourself out.

```bash
cat > /etc/ssh/sshd_config.d/00-keys-only.conf <<'EOF'
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitRootLogin prohibit-password
EOF
sshd -t && systemctl reload ssh
```

## Troubleshooting

| What you see | Fix |
| --- | --- |
| Deploy fails at "Check deploy settings" | A secret or `SITE_URL` is missing. The log names it. |
| `Permission denied (publickey)` | `VPS_SSH_KEY` must be the whole private key, including the `BEGIN` and `END` lines, and `VPS_USER` must be `deploy`. |
| `Host key verification failed` | Run `ssh-keyscan` again with exactly the address in `VPS_HOST` and the right port, and replace `VPS_KNOWN_HOSTS`. |
| `permission denied while trying to connect to the Docker daemon` | Run `usermod -aG docker deploy` on the VPS. |
| `.env is missing` | Create `/var/www/fsolution/.env` (step 7). |
| `502 Bad Gateway` | The site is not running. Check `docker compose ps` and `docker compose logs web` in `/var/www/fsolution`. |
| `413 Request Entity Too Large` on an upload | Raise `client_max_body_size` in `/etc/nginx/sites-available/fsolution`, then `systemctl reload nginx`. |
| Admin sign-in does not stick | Open the site over `https://`. Session cookies are `Secure`. |
| Links or page metadata point to localhost | Set the `SITE_URL` variable in GitHub and run the workflow again. |
