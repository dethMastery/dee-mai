import type { iChoice } from '#/modules/interfaces/choice'

const textListTH: Array<string> = [
  'ใช่ อย่างแน่นอน',
  'มันเป็นเรื่องที่แน่นอน',
  'ไม่ต้องสงสัยเลย',
  'คุณพึ่งพาสิ่งนี้ได้เลย',
  'เท่าที่เห็น ใช่',
  'มีความเป็นไปได้สูง',
  'แนวโน้มดูดี',
  'สัญญาณต่างๆ ชี้ไปที่คำว่าใช่',
  'เชื่อในสัญชาตญาณของคุณ',
  'ตอนนี้คือเวลาที่เหมาะสม',
  'ลองเสี่ยงดูสักตั้ง',
  'เรื่องน่าประหลาดใจที่น่ายินดีกำลังรอคุณอยู่',
  'อย่าลังเล',
  'คุณรู้อยู่แก่ใจแล้ว',
  'ทำตามเสียงหัวใจของคุณ',
  'อดทนรอหน่อย',
  'เตรียมรับมือกับสิ่งที่ไม่คาดคิด',
  'เดี๋ยวมันก็จะผ่านไป',
  'โฟกัสกับสิ่งที่สำคัญที่สุด',
  'ลองขอคำปรึกษาจากเพื่อนดู',
  'การเปลี่ยนแปลงกำลังจะมาถึง',
  'คิดบวกเข้าไว้',
  'ผลลัพธ์จะออกมาเป็นที่น่าพอใจ',
  'คุณมาถูกทางแล้ว',
  'เตรียมตัวสำหรับการเริ่มต้นใหม่',
  'เปิดใจให้กว้าง',
  'ตอบตกลงไปเลย',
  'โชคเข้าข้างคุณแล้ว',
  'ทุกสิ่งเกิดขึ้นย่อมมีเหตุผลเสมอ',
  'ให้อภัยและลืมมันไปซะ',
]
const textListEN: Array<string> = [
  'Yes, definitely.',
  'It is certain.',
  'Without a doubt.',
  'You may rely on it.',
  'As I see it, yes.',
  'Most likely.',
  'Outlook good.',
  'Signs point to yes.',
  'Trust your intuition.',
  'Now is the right time.',
  'Take a chance.',
  'A pleasant surprise awaits you.',
  'Do not hesitate.',
  'You already know the answer.',
  'Follow your heart.',
  'Be patient.',
  'Expect the unexpected.',
  'It will pass.',
  'Focus on what matters most.',
  'Seek advice from a friend.',
  'A change is coming.',
  'Stay positive.',
  'The outcome will be favorable.',
  'You are on the right track.',
  'Prepare for a new beginning.',
  'Keep an open mind.',
  'Say yes.',
  'Luck is on your side.',
  'Everything happens for a reason.',
  'Forgive and forget.',
]

const positive: Array<iChoice> = []

for (let i = 0; i < textListTH.length; i++) {
  const en: string = textListEN[i]
  const th: string = textListTH[i]

  const template: iChoice = {
    id: i,
    text: { en, th },
    isPositive: true,
  }

  positive.push(template)
}

export { positive }
