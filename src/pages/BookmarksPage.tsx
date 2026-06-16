import { useMemo, useState } from 'react'
import questions from '../data/questions-a.json'
import { storage } from '../utils/storage'
import type { Question } from '../types/exam'

const typedQuestions = questions as Question[]

export function BookmarksPage() {
  const [bookmarkIds, setBookmarkIds] = useState<number[]>(storage.getBookmarks())
  const bookmarkedQuestions = useMemo(
    () => typedQuestions.filter((q) => bookmarkIds.includes(q.id)),
    [bookmarkIds],
  )
  const handleRemoveBookmark = (id: number) => {
    storage.toggleBookmark(id)
    setBookmarkIds(storage.getBookmarks())
  }

  return (
    <div style={{ maxWidth: 760, margin: '0 auto' }}>
      <h1>Câu đã đánh dấu</h1>

      {bookmarkedQuestions.length === 0 ? (
        <p>Bạn chưa đánh dấu câu nào.</p>
      ) : (
        <div style={{ display: 'grid', gap: 16 }}>
          {bookmarkedQuestions.map((question) => (
            <div
              key={question.id}
              style={{
                padding: 16,
                border: '1px solid #ddd',
                borderRadius: 12,
                background: '#fff',
              }}
            >
              {question.isCritical && (
                <p style={{ color: 'red', fontWeight: 700 }}>Câu điểm liệt</p>
              )}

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
              <button
                onClick={() => handleRemoveBookmark(question.id)}
                style={{
                  marginTop: 12,
                  background: '#fff',
                  color: '#111827',
                  border: '1px solid #d1d5db',
                }}
              >
                Bỏ đánh dấu
              </button>
            </div>
            
          ))}
        </div>
      )}
    </div>
  )
}