export function utcnow() {
  return new Date()
}

export function slugify(value: string) {
  const text = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
  return text || "item"
}

export function queryString(value: unknown) {
  if (Array.isArray(value)) return typeof value[0] === "string" ? value[0] : ""
  return typeof value === "string" ? value : ""
}

export function queryInt(value: unknown, fallback: number, min: number, max: number) {
  const parsed = Number(queryString(value) || value)
  if (!Number.isFinite(parsed)) return fallback
  return Math.min(max, Math.max(min, Math.trunc(parsed)))
}

export function queryBool(value: unknown): boolean | undefined {
  const raw = Array.isArray(value) ? value[0] : value
  if (raw === undefined || raw === "") return undefined
  if (raw === true || raw === "true" || raw === "1") return true
  if (raw === false || raw === "false" || raw === "0") return false
  return undefined
}
