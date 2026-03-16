/**
 * teacherDashboard.tsx
 *
 * Main dashboard for logged-in teachers.
 * Shows all subjects they own with lesson counts.
 *
 * Endpoints:
 *   GET /api/subjects → all subjects owned by the logged-in teacher
 */

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/authContext'
import { api } from '../../api/api'
import type { Subject } from '../../types'

export default function TeacherDashboard() {
  const { token } = useAuth()
  const navigate = useNavigate()

  const [subjects, setSubjects] = useState<Subject[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await api.get<Subject[]>('/subjects', token)
        setSubjects(res)
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Failed to load subjects')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [token])

  const totalLessons = subjects.reduce((sum, s) => sum + s.lessons.length, 0)

  function handleUploadLesson() {
    navigate('/teacher/subjects/new')
  }

  function handleViewPerformance() {
    navigate('/teacher/subjects')
  }

  function handleDownloadReports() {
    // Placeholder for future reporting feature
    window.alert('Report downloads are coming soon.')
  }

  if (loading) {
    return <div className="teacher-dashboard-status">Loading your dashboard…</div>
  }

  if (error) {
    return <div className="teacher-dashboard-status">Error: {error}</div>
  }

  return (
    <div className="teacher-dashboard">
      <header className="teacher-dashboard-header">
        <h1 className="teacher-dashboard-title">Teacher Dashboard</h1>
        <p className="teacher-dashboard-subtitle">
          Manage your math lessons and monitor student progress.
        </p>
      </header>

      <section aria-label="Main actions">
        <div className="teacher-dashboard-grid">
          <button
            type="button"
            className="teacher-dashboard-card"
            onClick={handleUploadLesson}
          >
            <div>
              <div className="teacher-dashboard-card-label">Create</div>
              <div className="teacher-dashboard-card-title">Upload Lesson</div>
              <p className="teacher-dashboard-card-desc">
                Add new math lessons, activities, and practice sets for your classes.
              </p>
            </div>
            <div className="teacher-dashboard-card-footer">
              <span className="teacher-dashboard-card-pill">
                {totalLessons} total lessons
              </span>
              <span className="teacher-dashboard-card-arrow">→</span>
            </div>
          </button>

          <button
            type="button"
            className="teacher-dashboard-card"
            onClick={handleViewPerformance}
          >
            <div>
              <div className="teacher-dashboard-card-label">Insights</div>
              <div className="teacher-dashboard-card-title">View Student Performance</div>
              <p className="teacher-dashboard-card-desc">
                Track completion, scores, and growth across your math subjects.
              </p>
            </div>
            <div className="teacher-dashboard-card-footer">
              <span className="teacher-dashboard-card-pill">
                {subjects.length} active courses
              </span>
              <span className="teacher-dashboard-card-arrow">→</span>
            </div>
          </button>

          <button
            type="button"
            className="teacher-dashboard-card"
            onClick={handleDownloadReports}
          >
            <div>
              <div className="teacher-dashboard-card-label">Reports</div>
              <div className="teacher-dashboard-card-title">Download Reports</div>
              <p className="teacher-dashboard-card-desc">
                Export class summaries and grade reports to share with guardians.
              </p>
            </div>
            <div className="teacher-dashboard-card-footer">
              <span className="teacher-dashboard-card-pill">PDF / CSV</span>
              <span className="teacher-dashboard-card-arrow">→</span>
            </div>
          </button>
        </div>
      </section>

      <section className="teacher-dashboard-section" aria-label="Math resources">
        <div className="teacher-dashboard-section-header">
          <div>
            <div className="teacher-dashboard-section-title">Math Resources</div>
            <div className="teacher-dashboard-section-subtitle">
              Quickly access prepared content and ready-to-use assessments.
            </div>
          </div>
        </div>
        <div className="teacher-dashboard-resources">
          <button
            type="button"
            className="teacher-dashboard-chip"
            onClick={() => navigate('/teacher/subjects')}
          >
            <span className="teacher-dashboard-chip-icon">📚</span>
            <span>Lesson Library</span>
          </button>

          <button
            type="button"
            className="teacher-dashboard-chip"
            onClick={() => window.alert('Assessment templates will be available soon.')}
          >
            <span className="teacher-dashboard-chip-icon">🧮</span>
            <span>Assessment Templates</span>
          </button>
        </div>
      </section>

      <section className="teacher-dashboard-section" aria-label="Your courses overview">
        <div className="teacher-dashboard-section-header">
          <div>
            <div className="teacher-dashboard-section-title">My Math Courses</div>
            <div className="teacher-dashboard-section-subtitle">
              A quick snapshot of your subjects and lesson counts.
            </div>
          </div>
        </div>

        {subjects.length === 0 ? (
          <p className="teacher-dashboard-empty">
            You do not have any subjects yet. Start by creating your first course from the
            &ldquo;Upload Lesson&rdquo; card.
          </p>
        ) : (
          <div className="teacher-dashboard-subjects">
            {subjects.map(subject => (
              <article
                key={subject.id}
                className="teacher-dashboard-subject-card"
              >
                <div className="teacher-dashboard-subject-title">{subject.title}</div>
                <div className="teacher-dashboard-subject-meta">
                  <span>{subject.lessons.length} lessons</span>
                  <span>
                    Created{' '}
                    {new Date(subject.createdAt).toLocaleDateString(undefined, {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <div className="teacher-dashboard-subject-actions">
                  <button
                    type="button"
                    className="teacher-dashboard-subject-btn"
                    onClick={() => navigate(`/teacher/subjects/${subject.id}`)}
                  >
                    Manage course
                  </button>
                  <button
                    type="button"
                    className="teacher-dashboard-subject-btn"
                    onClick={() => navigate(`/teacher/subjects/${subject.id}/students`)}
                  >
                    View students
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
