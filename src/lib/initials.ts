/**
 * Up to two initials for a commenter's avatar: the first letter of the first
 * and the last word, or of the only word.
 *
 * "Letter" is a grapheme, not a UTF-16 unit: `name[0]` cut an emoji or a
 * character outside the BMP (𠮷) in half and the avatar showed �. Words are
 * split on any run of whitespace, full-width space (U+3000) included, so
 * "Sam   Lee" and "Jack　Deng" both get two letters. Generational suffixes
 * (Jr, Sr, II, III, IV) are not anyone's initial.
 */
const SUFFIX = /^(jr|sr|ii|iii|iv)\.?$/i

const segmenter =
  typeof Intl !== 'undefined' && 'Segmenter' in Intl
    ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
    : null

function firstGrapheme(word: string): string {
  if (segmenter) {
    const first = segmenter.segment(word)[Symbol.iterator]().next()
    if (!first.done) return first.value.segment
  }
  // No Segmenter: a code point at least never splits a surrogate pair.
  return Array.from(word)[0] ?? ''
}

export function initials(name: string | null | undefined, fallback = '?'): string {
  const words = (name ?? '').trim().split(/\s+/u).filter(Boolean)
  const named = words.length > 1 ? words.filter((w) => !SUFFIX.test(w)) : words
  const picked = named.length > 1 ? [named[0], named[named.length - 1]] : named.slice(0, 1)
  const letters = picked.map((w) => firstGrapheme(w).toUpperCase()).join('')
  return letters || fallback
}
