export type QuestionGroup =
  | 'rules'
  | 'critical'
  | 'ethics'
  | 'technique'
  | 'signs'
  | 'situations'

export interface AnswerOption {
  key: string
  text: string
}

export interface Question {
  id: number
  chapter: number
  group: QuestionGroup
  text: string
  answers: AnswerOption[]
  correctAnswers: string[]
  isCritical: boolean
  image: string | null
  explanation: string
}

export interface ExamConfig {
  totalQuestions: number
  durationMinutes: number
  passScore: number
  failOnCritical: boolean
  sections: {
    group: QuestionGroup
    count: number
  }[]
}

export interface ExamQuestion extends Question {
  selectedAnswers: string[]
}

export interface ExamResult {
  total: number
  correctCount: number
  isPassed: boolean
  failedByCritical: boolean
  wrongQuestionIds: number[]
}