/** Escape HTML before injecting highlighted markup. */
function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}

const KEYWORDS = new Set([
  "as",
  "async",
  "await",
  "break",
  "case",
  "catch",
  "class",
  "const",
  "continue",
  "default",
  "else",
  "enum",
  "export",
  "extends",
  "false",
  "finally",
  "for",
  "from",
  "function",
  "if",
  "implements",
  "import",
  "in",
  "interface",
  "let",
  "new",
  "null",
  "of",
  "return",
  "static",
  "super",
  "switch",
  "this",
  "throw",
  "true",
  "try",
  "type",
  "typeof",
  "undefined",
  "var",
  "void",
  "while",
  "with",
  "yield",
])

function wrap(kind: string, value: string) {
  return `<span class="code-token-${kind}">${escapeHtml(value)}</span>`
}

/**
 * Lightweight highlighter for the docs samples (mostly TSX/JSX, some CSS/TS).
 * Keeps colors restrained so Mercury’s warm paper still leads.
 */
export function highlightCode(source: string): string {
  let out = ""
  let i = 0
  const n = source.length

  while (i < n) {
    const ch = source[i]!

    // Line / block comments
    if (ch === "/" && source[i + 1] === "/") {
      let end = source.indexOf("\n", i)
      if (end === -1) end = n
      out += wrap("comment", source.slice(i, end))
      i = end
      continue
    }
    if (ch === "/" && source[i + 1] === "*") {
      let end = source.indexOf("*/", i + 2)
      end = end === -1 ? n : end + 2
      out += wrap("comment", source.slice(i, end))
      i = end
      continue
    }

    // Strings
    if (ch === "'" || ch === '"' || ch === "`") {
      const quote = ch
      let j = i + 1
      while (j < n) {
        if (source[j] === "\\") {
          j += 2
          continue
        }
        if (source[j] === quote) {
          j += 1
          break
        }
        j += 1
      }
      out += wrap("string", source.slice(i, j))
      i = j
      continue
    }

    // JSX / HTML tags
    if (ch === "<" && /[A-Za-z/!]/.test(source[i + 1] ?? "")) {
      out += wrap("punctuation", "<")
      i += 1

      if (source[i] === "/") {
        out += wrap("punctuation", "/")
        i += 1
      } else if (source[i] === "!") {
        // Keep doctype / comments-as-tags plain.
        const close = source.indexOf(">", i)
        const end = close === -1 ? n : close + 1
        out += wrap("comment", source.slice(i, end))
        i = end
        continue
      }

      // Tag name
      const nameStart = i
      while (i < n && /[\w.:-]/.test(source[i]!)) i += 1
      if (i > nameStart) out += wrap("tag", source.slice(nameStart, i))

      while (i < n && source[i] !== ">") {
        if (source[i] === "/" && source[i + 1] === ">") break

        // Preserve spacing inside tags as plain text.
        if (/\s/.test(source[i]!)) {
          const spaceStart = i
          while (i < n && /\s/.test(source[i]!)) i += 1
          out += escapeHtml(source.slice(spaceStart, i))
          continue
        }

        // Attribute name
        if (/[A-Za-z_]/.test(source[i]!)) {
          const attrStart = i
          while (i < n && /[\w-:.]/.test(source[i]!)) i += 1
          out += wrap("attr", source.slice(attrStart, i))
          continue
        }

        // Attribute value
        if (source[i] === "'" || source[i] === '"') {
          const quote = source[i]!
          let j = i + 1
          while (j < n && source[j] !== quote) j += 1
          if (j < n) j += 1
          out += wrap("string", source.slice(i, j))
          i = j
          continue
        }

        // Expression braces in JSX attributes: {...}
        if (source[i] === "{") {
          let depth = 0
          let j = i
          while (j < n) {
            if (source[j] === "{") depth += 1
            else if (source[j] === "}") {
              depth -= 1
              if (depth === 0) {
                j += 1
                break
              }
            } else if (
              source[j] === "'" ||
              source[j] === '"' ||
              source[j] === "`"
            ) {
              const q = source[j]!
              j += 1
              while (j < n) {
                if (source[j] === "\\") {
                  j += 2
                  continue
                }
                if (source[j] === q) {
                  j += 1
                  break
                }
                j += 1
              }
              continue
            }
            j += 1
          }
          // Recurse into the expression body so nested strings/keywords light up.
          out += wrap("punctuation", "{")
          out += highlightCode(source.slice(i + 1, j - 1))
          out += wrap("punctuation", "}")
          i = j
          continue
        }

        out += wrap("punctuation", source[i]!)
        i += 1
      }

      if (source[i] === "/" && source[i + 1] === ">") {
        out += wrap("punctuation", "/>")
        i += 2
        continue
      }
      if (source[i] === ">") {
        out += wrap("punctuation", ">")
        i += 1
      }
      continue
    }

    // Numbers
    if (
      /\d/.test(ch) &&
      (i === 0 || /[^\w]/.test(source[i - 1] ?? ""))
    ) {
      const start = i
      while (i < n && /[\d._]/.test(source[i]!)) i += 1
      if (source[i] === "%" || /[a-z]/i.test(source[i] ?? "")) {
        // CSS units like 16px, 1.5rem
        while (i < n && /[a-z%]/i.test(source[i]!)) i += 1
      }
      out += wrap("number", source.slice(start, i))
      continue
    }

    // Identifiers / keywords / CSS properties
    if (/[A-Za-z_$]/.test(ch)) {
      const start = i
      while (i < n && /[\w$]/.test(source[i]!)) i += 1
      const word = source.slice(start, i)

      // CSS property before a colon on the same line
      let k = i
      while (k < n && /[ \t]/.test(source[k]!)) k += 1
      if (source[k] === ":" && !KEYWORDS.has(word)) {
        out += wrap("property", word)
        continue
      }

      if (KEYWORDS.has(word)) {
        out += wrap("keyword", word)
      } else {
        out += escapeHtml(word)
      }
      continue
    }

    // Punctuation cluster
    if (/[{}()[\].,;=:+\-*/<>!&|?~%]/.test(ch)) {
      out += wrap("punctuation", ch)
      i += 1
      continue
    }

    out += escapeHtml(ch)
    i += 1
  }

  return out
}
