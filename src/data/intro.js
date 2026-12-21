// The recorded welcome. `at` is the second in the recording where each line or product is spoken.
export const intro = {
  audio: '/voice/intro.mp3',
  seconds: 31,
  lines: [
    { at: 0, text: 'Welcome to Abdulwahab’s Terminal.' },
    { at: 3.2, text: 'I am Abdulwahab Yusuf, an AI software engineer who turns complex problems into practical technology.' },
    { at: 12.5, text: 'I am a nine-time hackathon winner and the founder of Yabvil,' },
    { at: 17.8, text: 'where I built Classence, for smarter exam preparation;' },
    { at: 21.8, text: 'ResultCrest, for school results; and ClueQuest, for digital assessments.' },
    { at: 29.3, text: 'What would you like to know?' },
  ],
  products: [
    { name: 'Classence', at: 18.9 },
    { name: 'ResultCrest', at: 22 },
    { name: 'ClueQuest', at: 25.9 },
  ],
}
