import type { ExamQuestion, ExamResult } from '../types/exam'

function sameAnswers(a: string[], b: string[]) {
  if (a.length !== b.length) return false
  return [...a].sort().join('|') === [...b].sort().join('|')
}

export function gradeExam(
  questions: ExamQuestion[],
  passScore: number,
): ExamResult {
  let correctCount = 0
  let failedByCritical = false
  const wrongQuestionIds: number[] = []

  for (const question of questions) {
    const isCorrect = sameAnswers(
      question.selectedAnswers,
      question.correctAnswers,
    )

    if (isCorrect) {
      correctCount += 1
    } else {
      wrongQuestionIds.push(question.id)
      if (question.isCritical) {
        failedByCritical = true
      }
    }
  }

  return {
    total: questions.length,
    correctCount,
    failedByCritical,
    isPassed: !failedByCritical && correctCount >= passScore,
    wrongQuestionIds,
  }
}