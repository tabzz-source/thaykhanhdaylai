const fs = require('fs')
const path = require('path')

const groups = [
  { name: 'rules', count: 80 },
  { name: 'critical', count: 30 },
  { name: 'ethics', count: 20 },
  { name: 'technique', count: 20 },
  { name: 'signs', count: 70 },
  { name: 'situations', count: 30 },
]

const imageGroups = new Set(['signs', 'situations'])
let id = 1
const questions = []

for (const group of groups) {
  for (let i = 0; i < group.count; i++) {
    const qid = id++
    const hasImage = imageGroups.has(group.name) && (i % 3 === 0)
    questions.push({
      id: qid,
      chapter: Math.floor(Math.random() * 15) + 1,
      group: group.name,
      text: `Câu ${qid}: Đây là câu hỏi mẫu cho nhóm ${group.name}. Hãy chọn đáp án đúng nhất.`,
      answers: [
        { key: 'A', text: 'Đáp án A' },
        { key: 'B', text: 'Đáp án B' },
        { key: 'C', text: 'Đáp án C' },
        { key: 'D', text: 'Đáp án D' },
      ],
      correctAnswers: ['A'],
      isCritical: group.name === 'critical',
      image: hasImage ? '/placeholder.svg' : null,
      explanation: `Đây là giải thích mẫu cho câu ${qid}.`,
    })
  }
}

const filePath = path.join(__dirname, '..', 'src', 'data', 'questions-a.json')
fs.writeFileSync(filePath, JSON.stringify(questions, null, 2), 'utf8')
console.log(`Wrote ${questions.length} questions to ${filePath}`)
