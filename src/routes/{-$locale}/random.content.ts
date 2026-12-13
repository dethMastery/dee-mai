import { type Dictionary } from 'intlayer'

import { t } from 'intlayer'

const randomContent = {
  key: 'random',
  content: {
    answer: t({
      th: 'th',
      en: 'en',
    }),
    button: t({
      th: 'ตอบอีกครั้ง',
      en: 'Answer again',
    }),
  },
} satisfies Dictionary

export default randomContent
