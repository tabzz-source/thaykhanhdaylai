const KEYS = {
  wrongQuestions: 'gplxA.wrongQuestions',
  lastExamResult: 'gplxA.lastExamResult',
  bookmarks: 'gplxA.bookmarks',
  fontSize: 'gplxA.fontSize',
}

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function writeJSON<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value))
}

export const storage = {
  getWrongQuestions(): number[] {
    return readJSON<number[]>(KEYS.wrongQuestions, [])
  },

  setWrongQuestions(ids: number[]) {
    writeJSON(KEYS.wrongQuestions, Array.from(new Set(ids)))
  },

  addWrongQuestions(ids: number[]) {
    const current = this.getWrongQuestions()
    this.setWrongQuestions([...current, ...ids])
  },

  getLastExamResult<T>() {
    return readJSON<T | null>(KEYS.lastExamResult, null)
  },

  setLastExamResult<T>(value: T) {
    writeJSON(KEYS.lastExamResult, value)
  },

  getBookmarks(): number[] {
    return readJSON<number[]>(KEYS.bookmarks, [])
  },

  setBookmarks(ids: number[]) {
    writeJSON(KEYS.bookmarks, Array.from(new Set(ids)))
  },

  getFontSize(): 'medium' | 'large' | 'xlarge' {
    return readJSON<'medium' | 'large' | 'xlarge'>(KEYS.fontSize, 'large')
  },

  setFontSize(value: 'medium' | 'large' | 'xlarge') {
    writeJSON(KEYS.fontSize, value)
  },

  toggleBookmark(id: number) {
    const current = this.getBookmarks()
    if (current.includes(id)) {
      this.setBookmarks(current.filter((item) => item !== id))
    } else {
      this.setBookmarks([...current, id])
    }
  },
}