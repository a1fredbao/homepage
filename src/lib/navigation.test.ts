import { describe, expect, test } from 'bun:test'
import { parseSiteLocation } from './navigation'

describe('static-site navigation', () => {
  test('keeps section links on the homepage, including the journal index', () => {
    for (const anchor of ['top', 'work', 'about', 'play', 'journal', 'contact']) {
      expect(parseSiteLocation(`#${anchor}`)).toEqual({ page: 'home', anchor })
    }
    expect(parseSiteLocation('')).toEqual({ page: 'home', anchor: undefined })
    expect(parseSiteLocation('#')).toEqual({ page: 'home', anchor: undefined })
  })

  test('opens article links without confusing them with the journal index', () => {
    expect(parseSiteLocation('#journal/a-note')).toEqual({ page: 'journal', slug: 'a-note' })
    expect(parseSiteLocation('#journal/')).toEqual({ page: 'journal', slug: undefined })
  })

  test('decodes bilingual article slugs once', () => {
    expect(parseSiteLocation('#journal/%E7%AC%94%E8%AE%B0')).toEqual({
      page: 'journal',
      slug: '笔记',
    })
    expect(parseSiteLocation('#journal/a%20note')).toEqual({ page: 'journal', slug: 'a note' })
    expect(parseSiteLocation('#journal/100%2525')).toEqual({ page: 'journal', slug: '100%25' })
  })

  test('keeps malformed article routes in the reader so it can show a helpful message', () => {
    for (const slug of ['%E0%A4%A', '%', '%zz']) {
      expect(parseSiteLocation(`#journal/${slug}`)).toEqual({ page: 'journal', slug: undefined })
    }
  })

  test('ignores malformed section hashes without throwing', () => {
    expect(parseSiteLocation('#%E0%A4%A')).toEqual({ page: 'home', anchor: undefined })
  })
})
