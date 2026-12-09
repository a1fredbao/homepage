export type SiteLocation = { page: 'home'; anchor?: string } | { page: 'journal'; slug?: string }

/** Static-host routes share a hash with section links; malformed URLs stay readable. */
export function parseSiteLocation(hash: string): SiteLocation {
  const journal = hash.startsWith('#journal/')
  let value: string | undefined
  try {
    value = decodeURIComponent(hash.slice(journal ? 9 : 1)) || undefined
  } catch {
    value = undefined
  }
  return journal ? { page: 'journal', slug: value } : { page: 'home', anchor: value }
}
