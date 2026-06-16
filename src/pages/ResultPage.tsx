import { Link } from 'react-router-dom'
import { storage } from '../utils/storage'
import type { ExamQuestion, ExamResult } from '../types/exam'

interface StoredResult {
  result: ExamResult
  questions: ExamQuestion[]
}

export function ResultPage() {
  const data = storage.getLastExamResult<StoredResult>()

  if (!data) {
    return (
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <h1>Kết quả</h1>
        <p>Chưa có kết quả thi nào.</p>
        <Link to="/exam">Bắt đầu thi thử</Link>
      </div>
    )
  }

  const { result } = data

  return (
    <div style={{ maxWidth: 700, margin: '0 auto' }}>
      <h1>Kết quả bài thi</h1>

      <div
        style={{
          padding: 16,
          border: '1px solid #ddd',
          borderRadius: 12,
          background: '#fff',
          marginBottom: 16,
        }}
      >
        <h2 style={{ color: result.isPassed ? 'green' : 'red' }}>
          {result.isPassed ? 'Đậu' : 'Chưa đạt'}
        </h2>

        <p>
          Bạn làm đúng <strong>{result.correctCount}/{result.total}</strong> câu.
        </p>

        {result.failedByCritical && (
          <p style={{ color: 'red', fontWeight: 700 }}>
            Bạn bị sai câu điểm liệt nên không đạt.
          </p>
        )}

        {!result.failedByCritical && !result.isPassed && (
          <p style={{ color: 'red', fontWeight: 700 }}>
            Bạn chưa đủ số câu đúng để đạt.
          </p>
        )}
      </div>

      <div
        style={{
          padding: 16,
          border: '1px solid #ddd',
          borderRadius: 12,
          background: '#fff',
          marginBottom: 16,
        }}
      >
        <h3>Các câu làm sai</h3>

        {result.wrongQuestionIds.length === 0 ? (
          <p>Bạn không có câu sai nào.</p>
        ) : (
          <ul>
            {result.wrongQuestionIds.map((id) => (
              <li key={id}>Câu số {id}</li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Link to="/wrong">Ôn câu sai</Link>
        <Link to="/exam">Thi lại</Link>
      </div>
    </div>
  )
}