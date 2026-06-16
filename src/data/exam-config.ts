import type { ExamConfig } from '../types/exam'

export const examConfig: ExamConfig = {
  totalQuestions: 25,
  durationMinutes: 19,
  passScore: 23,
  failOnCritical: true,
  sections: [
    { group: 'rules', count: 8 },
    { group: 'critical', count: 1 },
    { group: 'ethics', count: 1 },
    { group: 'technique', count: 1 },
    { group: 'signs', count: 8 },
    { group: 'situations', count: 6 },
  ],
}

export const groupLabels = {
  rules: 'Quy tắc giao thông',
  critical: 'Câu điểm liệt',
  ethics: 'Đạo đức / văn hóa giao thông',
  technique: 'Kỹ thuật lái xe',
  signs: 'Biển báo',
  situations: 'Sa hình / tình huống',
}