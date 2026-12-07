import "server-only";

export function escapeHtml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const DEFAULT_FOOTER = "কোন ইমেইল পাবে, তা Settings থেকে বদলাতে পারো।";

// Bangla needs a font that has the script; email apps fall back to the system's Bangla font.
const FONT_STACK = "'Noto Sans Bengali','Hind Siliguri',Arial,sans-serif";

export function layout(content: string, footer = DEFAULT_FOOTER) {
  return `
  <div style="font-family:${FONT_STACK};max-width:520px;margin:0 auto;padding:24px;color:#1b2140;line-height:1.6">
    <p style="font-weight:bold;font-size:18px;margin:0 0 24px">LearnLoop</p>
    ${content}
    <p style="color:#5d6485;font-size:12px;margin-top:32px">${footer}</p>
  </div>`;
}

export function button(label: string, href: string) {
  return `<a href="${href}" style="display:inline-block;background:#2f44c9;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:bold">${label}</a>`;
}
