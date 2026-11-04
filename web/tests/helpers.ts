import { mkdtempSync } from "fs"
import { tmpdir } from "os"
import { join } from "path"

/** Points the server modules at a fresh database and upload folder. Call before the first database access. */
export function useTempData() {
  const dir = mkdtempSync(join(tmpdir(), "fsolution-test-"))
  process.env.DATABASE_PATH = join(dir, "test.db")
  process.env.UPLOAD_DIR = join(dir, "uploads")
  return dir
}
