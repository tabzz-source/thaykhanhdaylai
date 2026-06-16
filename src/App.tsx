import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { TopicListPage } from './pages/TopicListPage'
import { StudyPage } from './pages/StudyPage'
import { ExamPage } from './pages/ExamPage'
import { ResultPage } from './pages/ResultPage'
import { WrongAnswersPage } from './pages/WrongAnswersPage'
import { CriticalStudyPage } from './pages/CriticalStudyPage'
import { BookmarksPage } from './pages/BookmarksPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="topics" element={<TopicListPage />} />
        <Route path="study/:group" element={<StudyPage />} />
        <Route path="exam" element={<ExamPage />} />
        <Route path="result" element={<ResultPage />} />
        <Route path="wrong" element={<WrongAnswersPage />} />
        <Route path="critical" element={<CriticalStudyPage />} />
        <Route path="bookmarks" element={<BookmarksPage />} />
      </Route>
    </Routes>
  )
}