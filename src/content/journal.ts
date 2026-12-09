import type { LocalizedText } from './site'

export type JournalBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; level: 2 | 3; text: string }
  | { type: 'code'; language: string; code: string }
  | { type: 'list'; items: string[]; ordered?: boolean }

export interface JournalPost {
  slug: string
  title: LocalizedText
  summary: LocalizedText
  /** ISO calendar date, for example YYYY-MM-DD. */
  publishedAt: string
  tags: string[]
  content: { en: JournalBlock[]; zh: JournalBlock[] }
}

// Add real, published writing here. The empty collection is intentional.
export const journalPosts: JournalPost[] = []

export function getPostBySlug(slug: string): JournalPost | undefined {
  return journalPosts.find((post) => post.slug === slug)
}
