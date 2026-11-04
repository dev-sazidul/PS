// Run with `npm run seed` (add `-- --force` to replace existing demonstration content).
import { loadEnvConfig } from "@next/env"

loadEnvConfig(process.cwd())

async function main() {
  const { ensureInitialAdmin } = await import("../src/server/admins")
  const { closeDb } = await import("../src/server/db")
  const { seedContent } = await import("../src/server/seed")
  try {
    await ensureInitialAdmin()
    seedContent({ force: process.argv.includes("--force") })
  } finally {
    closeDb()
  }
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
