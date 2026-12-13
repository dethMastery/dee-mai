import type { iChoice } from '#/modules/interfaces/choice'

import { positive } from './yes'

const textListTH: Array<string> = [
  'ไม่ ไม่เลยสักนิด',
  'อย่าไปคาดหวังกับมันเลย',
  'คำตอบของฉันคือไม่',
  'แหล่งข่าวของฉันบอกว่าไม่',
  'แนวโน้มไม่ค่อยดีเท่าไหร่',
  'น่าสงสัยมาก (ไม่น่าเป็นไปได้)',
  'คำตอบยังไม่ชัดเจน ลองถามใหม่อีกครั้ง',
  'ค่อยถามใหม่ภายหลัง',
  'ตอนนี้ยังไม่บอกจะดีกว่า',
  'ไม่สามารถทำนายได้ในตอนนี้',
  'ตั้งสมาธิแล้วถามใหม่อีกครั้ง',
  'รอโอกาสที่ดีกว่านี้',
  'ปล่อยวางมันไปเถอะ',
  'ดำเนินการด้วยความระมัดระวัง',
  'ทบทวนวิธีการของคุณใหม่อีกครั้ง',
  'อย่าหันหลังกลับไปมอง',
  'มันไม่คุ้มค่าที่จะพยายาม',
  'ปฏิเสธไปเถอะ',
  'มีอุปสรรคที่ซ่อนอยู่',
  'อย่ารีบร้อนตัดสินใจ',
]
const textListEN: Array<string> = [
  'No, not at all.',
  'Do not count on it.',
  'My reply is no.',
  'My sources say no.',
  'Outlook not so good.',
  'Very doubtful.',
  'Reply hazy, try again.',
  'Ask again later.',
  'Better not tell you now.',
  'Cannot predict now.',
  'Concentrate and ask again.',
  'Wait for a better opportunity.',
  'Let it go.',
  'Proceed with caution.',
  'Reconsider your approach.',
  "Don't look back.",
  'It’s not worth the effort.',
  'Say no.',
  'There is a hidden obstacle.',
  "Don't rush into it.",
]

const negative: Array<iChoice> = []

for (let i = 0; i < textListTH.length; i++) {
  const th: string = textListTH[i]
  const en: string = textListEN[i]

  const template: iChoice = {
    id: positive.length + i,
    text: { th, en },
    isPositive: false,
  }

  negative.push(template)
}

export { negative }
