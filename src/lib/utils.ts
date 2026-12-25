/** Addresses published with a spelling mistake. They stay as they are after the name is corrected. */
const KEPT_ADDRESSES: Record<string, string> = {
  '2026-business-impact-report': '2026-business-impact-repor',
}

export function slugify(text: string): string {
  const slug = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return KEPT_ADDRESSES[slug] ?? slug
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function formatNumber(num: number): string {
  return num.toLocaleString('en-US')
}

/** Fix ALL CAPS or all lowercase publisher names to title case */
export function titleCase(text: string): string {
  // If it's an acronym (3 chars or less, all caps), keep it
  if (text.length <= 4 && text === text.toUpperCase()) return text
  // If mixed case already, leave it alone
  if (text !== text.toUpperCase() && text !== text.toLowerCase()) return text
  // Convert ALL CAPS to title case
  return text
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase())
}
