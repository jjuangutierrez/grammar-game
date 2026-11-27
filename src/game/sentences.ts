import type { Sentence } from './types'

export const SENTENCES: readonly Sentence[] = [
  {
    spanish: 'Yo soy estudiante.',
    acceptedAnswers: ['I am a student'],
    grammarTip: "English needs 'a' before a job or role: 'a student'.",
  },
  {
    spanish: 'Ella tiene un perro.',
    acceptedAnswers: ['She has a dog'],
    grammarTip: "With he/she/it, 'have' becomes 'has'.",
  },
  {
    spanish: 'Nosotros vivimos en una casa grande.',
    acceptedAnswers: ['We live in a big house'],
    grammarTip: "Adjectives go before the noun in English: 'a big house'.",
  },
  {
    spanish: 'Él no trabaja los domingos.',
    acceptedAnswers: ["He doesn't work on Sundays"],
    grammarTip: "Negatives with he/she/it use 'doesn't' + base verb (work, not works). Days take 'on'.",
  },
  {
    spanish: '¿Te gusta el café?',
    acceptedAnswers: ['Do you like coffee?'],
    grammarTip: "Present-simple questions start with 'Do'. No 'the' when talking about things in general.",
  },
]
