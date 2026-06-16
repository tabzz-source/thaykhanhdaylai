import { NavLink, Outlet } from 'react-router-dom'
import { storage } from '../utils/storage'
import logoUrl from '../assets/logo.svg'

const bookmarkCount = storage.getBookmarks().length

export function Layout() {
  return (
    <div className="app-layout">
      <header className="site-header">
        <div className="site-header__inner">
          <NavLink to="/" className="brand">
            <img src={logoUrl} alt="Thầy Khanh Dạy Lái" className="brand__logo" />
            <div className="brand__text">
              <strong>Thầy Khanh Dạy Lái</strong>
              <span>Ôn thi GPLX hạng A</span>
            </div>
          </NavLink>

          <nav className="main-nav">
            <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Trang chủ
            </NavLink>

            <NavLink to="/topics" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Học theo chủ đề
            </NavLink>

            <NavLink to="/exam" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Thi thử
            </NavLink>

            <NavLink to="/wrong" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
              Câu sai
            </NavLink>

            <NavLink
              to="/bookmarks"
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              Đánh dấu ({bookmarkCount})            </NavLink>
          </nav>
        </div>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <p>© 2026 Thầy Khanh Dạy Lái</p>
          <p>Web ôn thi GPLX hạng A dành cho học viên tự luyện tập.</p>
        </div>
      </footer>
    </div>
  )
}