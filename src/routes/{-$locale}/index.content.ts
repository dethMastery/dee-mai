import type {Dictionary} from 'intlayer';

import { t } from 'intlayer'

const indexContent = {
  key: 'index',
  content: {
    heading: {
      header: t({
        th: 'ดีไหม',
        en: 'Dee Mai',
      }),
      desp: t({
        th: 'ไม่รู้อะไร ก็แค่ตั้งคำถามแล้วสุ่มเอาก็พอแล้วป่ะ',
        en: "If you don't know anything, just ask a question and randomly pick it. That's enough, right?",
      }),
      button: t({
        th: 'เริ่มถามเลย',
        en: 'Start asking now',
      }),
    },
  },
} satisfies Dictionary

export default indexContent
