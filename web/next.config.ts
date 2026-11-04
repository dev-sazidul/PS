import type { NextConfig } from "next"

const maxUploadMb = Math.max(1, Number(process.env.MAX_UPLOAD_MB || 8))

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
]

const pagePolicy = { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" }

const nextConfig: NextConfig = {
  // The Docker build sets STANDALONE_BUILD=1 to get a self-contained server in .next/standalone.
  output: process.env.STANDALONE_BUILD === "1" ? "standalone" : undefined,
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  experimental: {
    // Forms with a résumé or image go through Server Actions; leave room for the other fields.
    serverActions: { bodySizeLimit: `${maxUploadMb + 1}mb` },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Uploaded files set a stricter sandboxing policy in their own route handlers.
      { source: "/((?!uploads/|admin/files/).*)", headers: [pagePolicy] },
    ]
  },
}

export default nextConfig
