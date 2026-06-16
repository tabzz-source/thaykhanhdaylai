import type { ExamConfig, ExamQuestion, Question } from '../types/exam'

function shuffleArray<T>(input: T[]): T[] {
  const arr = [...input]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

function takeRandomByGroup(
  questions: Question[],
  group: Question['group'],
  count: number,
): Question[] {
  const candidates = questions.filter((q) => q.group === group)
  if (candidates.length < count) {
    throw new Error(
      `Insufficient questions for group '${group}'. Required ${count}, found ${candidates.length}.`,
    )
  }
  return shuffleArray(candidates).slice(0, count)
}

function validateQuestions(questions: Question[], config: ExamConfig) {
  const ids = new Set<number>()
  const counts = new Map<Question['group'], number>()

  for (const question of questions) {
    if (ids.has(question.id)) {
      throw new Error(`Duplicate question id found: ${question.id}`)
    }
    ids.add(question.id)
    counts.set(question.group, (counts.get(question.group) ?? 0) + 1)
  }

  for (const section of config.sections) {
    const available = counts.get(section.group) ?? 0
    if (available < section.count) {
      throw new Error(
        `Not enough questions for group '${section.group}': required ${section.count}, available ${available}`,
      )
    }
  }
}

export function generateExam(
  questions: Question[],
  config: ExamConfig,
): ExamQuestion[] {
  validateQuestions(questions, config)

  const selected: Question[] = []

  for (const section of config.sections) {
    const picked = takeRandomByGroup(questions, section.group, section.count)
    selected.push(...picked)
  }

  return shuffleArray(selected).map((question) => ({
    ...question,
    selectedAnswers: [],
  }))
}