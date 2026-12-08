import React, { useEffect, useState, useCallback } from 'react';
import { request } from './services/api';
import StudentRecords from './pages/StudentRecords';
import AttendancePage from './pages/AttendancePage';
import ExaminationsPage from './pages/ExaminationsPage';

const PAGE_META = {
  records: { title: 'Student Records', sub: 'Academic Roster, House Allocations & Guardian Directory' },
  attendance: { title: 'Daily Attendance', sub: 'Live Roll Call Tracking & Daily Presence Insights' },
  examinations: { title: 'Examinations & Grading', sub: 'Term Assessments, Automated Grades & Academic Remarks' }
};

export default function App() {
  const [page, setPage] = useState('records');
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [examinations, setExaminations] = useState([]);

  const loadData = useCallback(async () => {
    const [s, a, e] = await Promise.all([
      request('/students'),
      request('/attendance'),
      request('/examinations')
    ]);
    setStudents(s);
    setAttendance(a);
    setExaminations(e);
  }, []);

  useEffect(() => {
    loadData().catch(console.error);
  }, [loadData]);

  const presentToday = attendance.filter((a) => a.status === 'Present').length;
  const attendancePct = attendance.length ? Math.round((presentToday / attendance.length) * 100) : 0;
  const avgScore = examinations.length
    ? Math.round(examinations.reduce((sum, ex) => sum + ex.percentage, 0) / examinations.length)
    : 0;

  return (
    <div className="layout">
      <aside className="rail">
        <div>
          <div className="crest">
            <div className="crest-title">Veritas <span>SchoolOS</span></div>
            <div className="crest-sub">Academic Administration</div>
          </div>
          <nav className="nav">
            <button className={`nav-item ${page === 'records' ? 'active' : ''}`} onClick={() => setPage('records')}>
              Student Records
            </button>
            <button className={`nav-item ${page === 'attendance' ? 'active' : ''}`} onClick={() => setPage('attendance')}>
              Daily Attendance
            </button>
            <button className={`nav-item ${page === 'examinations' ? 'active' : ''}`} onClick={() => setPage('examinations')}>
              Examinations
            </button>
          </nav>
        </div>

        <div className="rail-footer">
          <strong>Alstyne Victor K. Arthur</strong>
          Full-Stack Web Designer
        </div>
      </aside>

      <main className="workspace">
        <header className="topbar">
          <div>
            <h1 className="page-title">{PAGE_META[page].title}</h1>
            <p className="page-meta">{PAGE_META[page].sub}</p>
          </div>
          <button className="btn-outline" onClick={loadData}>Sync Records</button>
        </header>

        <section className="metrics">
          <div className="metric-card">
            <div className="metric-label">Enrolled Students</div>
            <div className="metric-value">{students.length}</div>
          </div>
          <div className="metric-card gold">
            <div className="metric-label">Attendance Rate</div>
            <div className="metric-value">{attendancePct}%</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Exam Average</div>
            <div className="metric-value">{avgScore}%</div>
          </div>
          <div className="metric-card gold">
            <div className="metric-label">Published Grades</div>
            <div className="metric-value">{examinations.length}</div>
          </div>
        </section>

        {page === 'records' && <StudentRecords students={students} onRefresh={loadData} />}
        {page === 'attendance' && <AttendancePage students={students} attendance={attendance} onRefresh={loadData} />}
        {page === 'examinations' && <ExaminationsPage students={students} examinations={examinations} onRefresh={loadData} />}
      </main>
    </div>
  );
}
