import { Link } from 'react-router-dom'
import { groupLabels } from '../data/exam-config'

export function TopicListPage() {
  return (
    <div style={{ maxWidth: 420, margin: '0 auto' }}>
      <h1>Học theo chủ đề</h1>

      <div style={{ display: 'grid', gap: 12 }}>
        {Object.entries(groupLabels).map(([key, label]) => (
          <Link
            key={key}
            to={`/study/${key}`}
            style={{
              display: 'block',
              padding: '14px 16px',
              background: '#ffffff',
              border: '1px solid #d0d7de',
              borderRadius: 12,
            }}
          >
            {label}
          </Link>
        ))}
      </div>
    </div>
  )
}