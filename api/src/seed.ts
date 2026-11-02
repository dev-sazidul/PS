import { connect, disconnect, ensureIndexes } from "./database"
import { ensureAdmin, seedContent } from "./bootstrap"

async function run() {
  const force = process.argv.includes("--force")
  await connect()
  try {
    await ensureIndexes()
    await ensureAdmin()
    await seedContent(force)
  } finally {
    await disconnect()
  }
}

run().catch((error) => {
  console.error(error)
  process.exit(1)
})
