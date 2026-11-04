import assert from "node:assert/strict"
import { after, test } from "node:test"
import { authenticate, changeAdminPassword, ensureInitialAdmin, findAdminByEmail } from "../src/server/admins"
import { closeDb } from "../src/server/db"
import { ServiceError } from "../src/server/errors"
import { useTempData } from "./helpers"

useTempData()
after(() => closeDb())

const env = process.env as Record<string, string | undefined>

test("does not create an administrator in production with the example password", async () => {
  const previous = env.NODE_ENV
  env.NODE_ENV = "production"
  env.ADMIN_EMAIL = "Owner@Example.com"
  env.ADMIN_PASSWORD = "change-this-password"
  try {
    assert.equal(await ensureInitialAdmin(), "skipped")
  } finally {
    env.NODE_ENV = previous
  }
})

test("creates the first administrator once, with a lowercased email", async () => {
  env.ADMIN_PASSWORD = "a-real-password-123"
  assert.equal(await ensureInitialAdmin(), "created")
  env.ADMIN_EMAIL = "someone-else@example.com"
  assert.equal(await ensureInitialAdmin(), "exists", "changing the variables later does not add accounts")
  const admin = findAdminByEmail("owner@example.com")
  assert.ok(admin)
  assert.match(admin.password_hash, /^\$2[aby]\$12\$/)
})

test("authenticates only the right password", async () => {
  assert.ok(await authenticate("OWNER@example.com", "a-real-password-123"))
  assert.equal(await authenticate("owner@example.com", "wrong-password"), null)
  assert.equal(await authenticate("nobody@example.com", "a-real-password-123"), null)
})

test("changing the password checks the current one and ends other sessions", async () => {
  const admin = findAdminByEmail("owner@example.com")!
  await assert.rejects(changeAdminPassword(admin.id, "wrong-password", "another-password-456"), (error: unknown) => error instanceof ServiceError && error.status === 400)
  const updated = await changeAdminPassword(admin.id, "a-real-password-123", "another-password-456")
  assert.equal(updated.session_version, admin.session_version + 1)
  assert.equal(await authenticate("owner@example.com", "a-real-password-123"), null)
  assert.ok(await authenticate("owner@example.com", "another-password-456"))
})
