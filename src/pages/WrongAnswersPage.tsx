import { useMemo } from 'react'
import questions from '../data/questions-a.json'
import { storage } from '../utils/storage'
import type { Question } from '../types/exam'

const typedQuestions = questions as Question[]

export function WrongAnswersPage() {
  const wrongIds = storage.getWrongQuestions()

  const wrongQuestions = useMemo(
    () => typedQuestions.filter((q) => wrongIds.includes(q.id)),
    [wrongIds],
  )

  return (
    <div style={{ maxWidth: 760, margin: '0 auto' }}>
      <h1>Ôn câu sai</h1>

      {wrongQuestions.length === 0 ? (
        <p>Chưa có câu sai nào được lưu.</p>
      ) : (
        <div style={{ display: 'grid', gap: 16 }}>
          {wrongQuestions.map((question) => (
            <div
              key={question.id}
              style={{
                padding: 16,
                border: '1px solid #ddd',
                borderRadius: 12,
                background: '#fff',
              }}
            >
              <p>
                <strong>Câu {question.id}:</strong> {question.text}
              </p>

              {question.image && (
                <div
                  style={{
                    margin: '16px 0',
                    padding: 12,
                    borderRadius: 12,
                    background: '#f8fafc',
                    border: '1px solid #cbd5e1',
                  }}
                >
                  <img
                    src={question.image}
                    alt="Sa hình câu hỏi"
                    style={{ width: '100%', height: 'auto', borderRadius: 12 }}
                  />
                </div>
              )}

              <div style={{ display: 'grid', gap: 8 }}>
                {question.answers.map((answer) => (
                  <div key={answer.key}>
                    {answer.key}. {answer.text}
                  </div>
                ))}
              </div>

              <p style={{ marginTop: 12 }}>
                <strong>Đáp án:</strong> {question.correctAnswers.join(', ')}
              </p>

              <p>
                <strong>Giải thích:</strong> {question.explanation}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}