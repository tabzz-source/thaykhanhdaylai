import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import questions from '../data/questions-a.json'
import { groupLabels } from '../data/exam-config'
import { storage } from '../utils/storage'
import type { Question, QuestionGroup } from '../types/exam'

const typedQuestions = questions as Question[]

export function StudyPage() {
  const { group = 'rules' } = useParams<{ group: QuestionGroup }>()
  const filtered = useMemo(
    () => typedQuestions.filter((q) => q.group === group),
    [group],
  )

  const [index, setIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [bookmarks, setBookmarks] = useState<number[]>(storage.getBookmarks())

  const question = filtered[index]

  if (!question) {
    return (
      <div style={{ maxWidth: 760, margin: '0 auto' }}>
        <h1>{groupLabels[group]}</h1>
        <p>Chưa có câu hỏi trong nhóm này.</p>
      </div>
    )
  }

  const isBookmarked = bookmarks.includes(question.id)

  const handleToggleBookmark = () => {
    storage.toggleBookmark(question.id)
    setBookmarks(storage.getBookmarks())
  }

  return (
    <div style={{ maxWidth: 760, margin: '0 auto' }}>
      <h1>{groupLabels[group]}</h1>

      <div
        style={{
          marginBottom: 16,
          padding: 12,
          background: '#fff',
          border: '1px solid #d0d7de',
          borderRadius: 12,
        }}
      >
        <strong>
          Câu {index + 1} / {filtered.length}
        </strong>
      </div>

      <div
        style={{
          padding: 20,
          border: '1px solid #ddd',
          borderRadius: 12,
          background: '#fff',
          marginBottom: 16,
        }}
      >
        {question.isCritical && (
          <p style={{ color: 'red', fontWeight: 700 }}>Câu điểm liệt</p>
        )}

        <p style={{ fontSize: 20, lineHeight: 1.6 }}>
          <strong>Câu {question.id}:</strong> {question.text}
        </p>

        {question.image && (
          <div
            style={{
              marginTop: 16,
              marginBottom: 16,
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

        <div style={{ display: 'grid', gap: 10, marginTop: 16 }}>
          {question.answers.map((answer) => (
            <div
              key={answer.key}
              style={{
                padding: 12,
                border: '1px solid #d1d5db',
                borderRadius: 10,
                background: '#f9fafb',
              }}
            >
              <strong>{answer.key}.</strong> {answer.text}
            </div>
          ))}
        </div>

        {showAnswer && (
          <div
            style={{
              marginTop: 20,
              padding: 16,
              borderRadius: 12,
              background: '#eff6ff',
              border: '1px solid #bfdbfe',
            }}
          >
            <p>
              <strong>Đáp án đúng:</strong> {question.correctAnswers.join(', ')}
            </p>
            <p style={{ marginBottom: 0 }}>
              <strong>Giải thích:</strong> {question.explanation}
            </p>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <p style={{ fontWeight: 600, color: isBookmarked ? '#b45309' : '#6b7280' }}>
          {isBookmarked ? 'Câu này đã được đánh dấu' : 'Câu này chưa được đánh dấu'}
        </p>
        <button
          onClick={() => {
            setIndex((prev) => Math.max(0, prev - 1))
            setShowAnswer(false)
          }}
          disabled={index === 0}
        >
          Câu trước
        </button>

        <button onClick={() => setShowAnswer((prev) => !prev)}>
          {showAnswer ? 'Ẩn đáp án' : 'Xem đáp án'}
        </button>

        <button
          onClick={handleToggleBookmark}
          style={{
            background: isBookmarked ? '#fef3c7' : '#ffffff',
            color: '#111827',
            border: '1px solid #d1d5db',
          }}
        >
          {isBookmarked ? 'Bỏ đánh dấu' : 'Đánh dấu câu này'}
        </button>

        <button
          onClick={() => {
            setIndex((prev) => Math.min(filtered.length - 1, prev + 1))
            setShowAnswer(false)
          }}
          disabled={index === filtered.length - 1}
        >
          Câu sau
        </button>
      </div>
    </div>
  )
}