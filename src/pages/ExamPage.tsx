import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import questions from '../data/questions-a.json'
import { examConfig } from '../data/exam-config'
import { generateExam } from '../utils/exam-generator'
import { gradeExam } from '../utils/grading'
import { storage } from '../utils/storage'
import type { ExamQuestion, Question } from '../types/exam'

const typedQuestions = questions as Question[]

export function ExamPage() {
  const navigate = useNavigate()

  const initialQuestions = useMemo(
    () => generateExam(typedQuestions, examConfig),
    [],
  )

  const [examQuestions, setExamQuestions] =
    useState<ExamQuestion[]>(initialQuestions)
  const [index, setIndex] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(
    examConfig.durationMinutes * 60,
  )

  const handleSelect = (answerKey: string) => {
    setExamQuestions((prev) =>
      prev.map((q, idx) =>
        idx === index
          ? {
              ...q,
              selectedAnswers: [answerKey],
            }
          : q,
      ),
    )
  }

  const submitExam = () => {
    const result = gradeExam(examQuestions, examConfig.passScore)

    storage.addWrongQuestions(result.wrongQuestionIds)
    storage.setLastExamResult({
      result,
      questions: examQuestions,
    })

    navigate('/result')
  }

  useEffect(() => {
    if (secondsLeft <= 0) {
      submitExam()
      return
    }

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1)
    }, 1000)

    return () => window.clearInterval(timer)
  }, [secondsLeft])

  const current = examQuestions[index]

  if (!current) {
    return <div>Không có dữ liệu đề thi.</div>
  }

  const minutes = Math.floor(secondsLeft / 60)
  const seconds = secondsLeft % 60

  return (
    <div style={{ maxWidth: 760, margin: '0 auto' }}>
      <h1>Thi thử</h1>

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
          Thời gian còn lại: {String(minutes).padStart(2, '0')}:
          {String(seconds).padStart(2, '0')}
        </strong>
      </div>

      <div
        style={{
          marginBottom: 16,
          padding: 16,
          border: '1px solid #ddd',
          borderRadius: 12,
          background: '#fff',
        }}
      >
        <p>
          <strong>
            Câu {index + 1} / {examQuestions.length}:
          </strong>{' '}
          {current.text}
        </p>

        {current.isCritical && (
          <p style={{ color: 'red', fontWeight: 700 }}>Câu điểm liệt</p>
        )}

        {current.image && (
          <div
            style={{
              marginBottom: 16,
              padding: 12,
              borderRadius: 12,
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
            }}
          >
            <img
              src={current.image}
              alt="Sa hình câu hỏi"
              style={{ width: '100%', height: 'auto', borderRadius: 12 }}
            />
          </div>
        )}

        <div style={{ display: 'grid', gap: 10 }}>
          {current.answers.map((answer) => {
            const selected = current.selectedAnswers.includes(answer.key)

            return (
              <button
                key={answer.key}
                onClick={() => handleSelect(answer.key)}
                style={{
                  textAlign: 'left',
                  padding: 12,
                  borderRadius: 10,
                  border: selected ? '2px solid #2563eb' : '1px solid #d1d5db',
                  background: selected ? '#eff6ff' : '#fff',
                  color: '#111827',
                }}
              >
                <strong>{answer.key}.</strong> {answer.text}
              </button>
            )
          })}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: 8,
          marginBottom: 16,
        }}
      >
        {examQuestions.map((item, idx) => (
          <button
            key={item.id}
            onClick={() => setIndex(idx)}
            style={{
              padding: 10,
              borderRadius: 10,
              border: '1px solid #d1d5db',
              background:
                idx === index
                  ? '#2563eb'
                  : item.selectedAnswers.length > 0
                  ? '#dcfce7'
                  : '#fff',
              color: idx === index ? '#fff' : '#111827',
            }}
          >
            {idx + 1}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button
          onClick={() => setIndex((prev) => Math.max(0, prev - 1))}
          disabled={index === 0}
        >
          Câu trước
        </button>

        <button
          onClick={() =>
            setIndex((prev) => Math.min(examQuestions.length - 1, prev + 1))
          }
          disabled={index === examQuestions.length - 1}
        >
          Câu sau
        </button>

        <button onClick={submitExam}>Nộp bài</button>
      </div>
    </div>
  )
}