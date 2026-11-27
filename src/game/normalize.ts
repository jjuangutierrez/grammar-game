// Contractions are expanded so both forms always compare equal.
const CONTRACTIONS: Readonly<Record<string, string>> = {
  "i'm": 'i am',
  "don't": 'do not',
  "doesn't": 'does not',
  "isn't": 'is not',
  "aren't": 'are not',
  "you're": 'you are',
  "he's": 'he is',
  "she's": 'she is',
  "it's": 'it is',
  "we're": 'we are',
  "they're": 'they are',
  "can't": 'can not',
  cannot: 'can not',
}

/**
 * Turns text into comparable words: lowercase, curly apostrophes fixed,
 * punctuation (. , ! ? ¿ ¡ ; : ") removed, extra spaces collapsed, contractions expanded.
 */
export function normalizeWords(text: string): string[] {
  const cleaned = text
    .toLowerCase()
    .replace(/[‘’ʼ`]/g, "'")
    .replace(/[.,!?¿¡;:"“”]/g, ' ')

  return cleaned
    .split(/\s+/)
    .filter((word) => word !== '')
    .flatMap((word) => (CONTRACTIONS[word] ?? word).split(' '))
}

export function normalizeAnswer(text: string): string {
  return normalizeWords(text).join(' ')
}
