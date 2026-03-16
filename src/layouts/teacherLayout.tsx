import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/authContext'

export default function TeacherLayout() {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  function handleLogout() {
    logout()
    navigate('/login')
  }

  function closeSidebar() {
    setSidebarOpen(false)
  }

  return (
    <div className="lms-app">
      <header className="lms-header">
        <div className="lms-header-left">
          <button
            type="button"
            className="lms-mobile-toggle"
            onClick={() => setSidebarOpen(open => !open)}
          >
            ☰
          </button>
          <div className="lms-logo">DCS CLMS</div>
          <div className="lms-header-text">
            <div className="lms-header-title">
              Dolores Central School Math LMS for Teachers
            </div>
            <div className="lms-header-subtitle">Teach, track, and support every learner.</div>
          </div>
        </div>

        <div className="lms-header-right">
          <div className="lms-profile">
            <div className="lms-profile-meta">
              <span className="lms-profile-name">Mr. Palinawan</span>
              <span className="lms-profile-role">Teacher</span>
            </div>
            <div className="lms-avatar">MP</div>
          </div>
          <button type="button" className="lms-logout-btn" onClick={handleLogout}>
            <span>Logout</span>
          </button>
        </div>
      </header>

      <div className="lms-layout">
        <aside className={`lms-sidebar ${sidebarOpen ? 'lms-sidebar--open' : ''}`}>
          <div className="lms-sidebar-title">Teacher Menu</div>
          <nav className="lms-nav" aria-label="Teacher navigation">
            <NavLink
              to="/teacher/dashboard"
              onClick={closeSidebar}
              className={({ isActive }) =>
                `lms-nav-item ${isActive ? 'lms-nav-item-active' : ''}`
              }
              end
            >
              <span className="lms-nav-label">Home</span>
            </NavLink>

            <NavLink
              to="/teacher/dashboard"
              onClick={closeSidebar}
              className={({ isActive }) =>
                `lms-nav-item ${isActive ? 'lms-nav-item-active' : ''}`
              }
            >
              <span className="lms-nav-label">Dashboard</span>
              <span className="lms-nav-pill">Today</span>
            </NavLink>

            <NavLink
              to="/teacher/subjects"
              onClick={closeSidebar}
              className={({ isActive }) =>
                `lms-nav-item ${isActive ? 'lms-nav-item-active' : ''}`
              }
            >
              <span className="lms-nav-label">Courses</span>
            </NavLink>

            <button
              type="button"
              className="lms-nav-item"
              onClick={closeSidebar}
            >
              <span className="lms-nav-label">Resources</span>
            </button>

            <button
              type="button"
              className="lms-nav-item"
              onClick={closeSidebar}
            >
              <span className="lms-nav-label">Help</span>
            </button>
          </nav>
        </aside>

        <main className="lms-main" onClick={closeSidebar}>
          <div className="lms-main-inner">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
