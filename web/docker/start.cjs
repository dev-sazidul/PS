// Container entry point. On the first start, when the database file does not exist
// yet, it loads the starter content and creates the first administrator. Then it
// starts the Next.js server.
const { existsSync } = require("node:fs")
const { resolve } = require("node:path")
const { spawnSync } = require("node:child_process")

const database = resolve(process.env.DATABASE_PATH || "data/fsolution.db")

if (process.env.SEED_ON_FIRST_START !== "false" && !existsSync(database)) {
  console.info(`No database at ${database}. Loading the starter content.`)
  const seed = spawnSync(process.execPath, [resolve(__dirname, "seed.cjs")], { stdio: "inherit" })
  if (seed.status !== 0) process.exit(seed.status ?? 1)
}

require("./server.js")
