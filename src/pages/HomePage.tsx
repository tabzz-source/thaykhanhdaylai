import { Link } from 'react-router-dom'
import { storage } from '../utils/storage'
import { useState } from 'react'

export function HomePage() {
  const bookmarkCount = storage.getBookmarks().length
  const [fontSize, setFontSize] = useState<'medium' | 'large' | 'xlarge'>(
  storage.getFontSize(),
  )

  const handleFontSizeChange = (value: 'medium' | 'large' | 'xlarge') => {
    setFontSize(value)
    storage.setFontSize(value)
    document.documentElement.dataset.font = value
  }

  return (
    <div style={{ maxWidth: 520, margin: '0 auto' }}>
      <h1 style={{ marginBottom: 12 }}>Ôn thi GPLX hạng A</h1>
      <p style={{ marginBottom: 20, fontSize: 18 }}>
        Chọn chức năng để bắt đầu
      </p>
      <div
        style={{
          marginBottom: 20,
          padding: 16,
          background: '#ffffff',
          border: '1px solid #d0d7de',
          borderRadius: 14,
        }}
      >
        <p style={{ marginTop: 0, marginBottom: 12, fontWeight: 600 }}>Cỡ chữ</p>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            onClick={() => handleFontSizeChange('medium')}
            style={{
              background: fontSize === 'medium' ? '#dbeafe' : '#fff',
              color: '#111827',
              border: '1px solid #d1d5db',
            }}
          >
            Vừa
          </button>

          <button
            onClick={() => handleFontSizeChange('large')}
            style={{
              background: fontSize === 'large' ? '#dbeafe' : '#fff',
              color: '#111827',
              border: '1px solid #d1d5db',
            }}
          >
            To
          </button>

          <button
            onClick={() => handleFontSizeChange('xlarge')}
            style={{
              background: fontSize === 'xlarge' ? '#dbeafe' : '#fff',
              color: '#111827',
              border: '1px solid #d1d5db',
            }}
          >
            Rất to
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gap: 14 }}>
        <Link
          to="/topics"
          style={{
            display: 'block',
            padding: '18px 18px',
            background: '#ffffff',
            border: '1px solid #d0d7de',
            borderRadius: 14,
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          Học theo chủ đề
        </Link>

        <Link
          to="/exam"
          style={{
            display: 'block',
            padding: '18px 18px',
            background: '#ffffff',
            border: '1px solid #d0d7de',
            borderRadius: 14,
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          Thi thử
        </Link>

        <Link
          to="/wrong"
          style={{
            display: 'block',
            padding: '18px 18px',
            background: '#ffffff',
            border: '1px solid #d0d7de',
            borderRadius: 14,
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          Ôn câu sai
        </Link>

        <Link
          to="/critical"
          style={{
            display: 'block',
            padding: '18px 18px',
            background: '#ffffff',
            border: '1px solid #d0d7de',
            borderRadius: 14,
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          Ôn câu điểm liệt
        </Link>
        <Link
          to="/bookmarks"
          style={{
            display: 'block',
            marginTop: 20,
            padding: 16,
            background: '#ffffff',
            border: '1px solid #d0d7de',
            borderRadius: 14,
          }}
        >
          <strong>Câu đã đánh dấu:</strong> {bookmarkCount}
        </Link>
      </div>

      <div
        style={{
          marginTop: 20,
          padding: 16,
          background: '#ffffff',
          border: '1px solid #d0d7de',
          borderRadius: 14,
        }}
      >
        <strong>Câu đã đánh dấu:</strong> {bookmarkCount}
      </div>
    </div>
  )
}