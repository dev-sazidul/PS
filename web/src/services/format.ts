/** Uploaded images are served by this app at /uploads, so stored URLs are already usable as-is. */
export function mediaUrl(url?: string | null) {
  return url || ""
}

export function copyOf(copy: Record<string, string> | undefined, key: string) {
  return copy?.[key] ?? ""
}

export function headlineParts(text: string, highlight?: string) {
  if (!highlight || !text.includes(highlight)) return { before: text, highlight: "", after: "" }
  const [before, after] = text.split(highlight)
  return { before: before ?? "", highlight, after: after ?? "" }
}

function inline(text: string) {
  return text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
}

export function renderMarkdown(source: string) {
  const escaped = source.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  return escaped
    .trim()
    .split(/\n{2,}/)
    .map((block) => {
      const lines = block.split("\n").filter((line) => line.length > 0)
      if (lines.length && lines.every((line) => line.startsWith("## "))) {
        return lines.map((line) => `<h2>${inline(line.slice(3))}</h2>`).join("")
      }
      if (lines.length && lines.every((line) => line.startsWith("- "))) {
        return `<ul>${lines.map((line) => `<li>${inline(line.slice(2))}</li>`).join("")}</ul>`
      }
      return `<p>${lines.map((line) => inline(line)).join("<br />")}</p>`
    })
    .join("")
}

export function categoryLabel(category: string) {
  const labels: Record<string, string> = {
    blog: "Blog",
    insight: "Technology insights",
    "case-study": "Case studies",
    news: "Company news",
    whitepaper: "Whitepapers",
    tutorial: "Tutorials",
  }
  return labels[category] ?? category
}
