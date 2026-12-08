import React, { useState } from 'react';
import { request } from '../services/api';

export default function ExaminationsPage({ students, examinations, onRefresh }) {
  const [form, setForm] = useState({
    studentId: '', term: 'Mid-Term 2026', subject: 'Mathematics', maxMarks: 100, marksObtained: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await request('/examinations', { method: 'POST', body: JSON.stringify(form) });
    setForm({ ...form, marksObtained: '' });
    onRefresh();
  };

  return (
    <>
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Publish Examination Score</h2>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <select required value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })}>
              <option value="">Select Student</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>{s.admissionNo} — {s.fullName}</option>
              ))}
            </select>
            <select value={form.term} onChange={(e) => setForm({ ...form, term: e.target.value })}>
              <option>Mid-Term 2026</option>
              <option>Final Term 2026</option>
              <option>Unit Assessment II</option>
            </select>
            <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
              <option>Mathematics</option>
              <option>English Literature</option>
              <option>Science</option>
              <option>Computer Science</option>
              <option>Social Studies</option>
            </select>
            <input required type="number" min="1" placeholder="Max Marks" value={form.maxMarks} onChange={(e) => setForm({ ...form, maxMarks: e.target.value })} />
            <input required type="number" min="0" max="100" step="0.5" placeholder="Marks Obtained" value={form.marksObtained} onChange={(e) => setForm({ ...form, marksObtained: e.target.value })} />
          </div>
          <button type="submit" className="btn-primary">+ Publish Score & Compute Grade</button>
        </form>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Examination Results & Gradebook</h2>
        </div>
        <table>
          <thead>
            <tr><th>Admission No</th><th>Student</th><th>Class</th><th>Term</th><th>Subject</th><th>Score</th><th>Grade</th><th>Remark</th></tr>
          </thead>
          <tbody>
            {examinations.map((ex) => (
              <tr key={ex.id}>
                <td><strong>{ex.admissionNo}</strong></td>
                <td>{ex.fullName}</td>
                <td>{ex.gradeLevel} — {ex.section}</td>
                <td>{ex.term}</td>
                <td>{ex.subject}</td>
                <td>{ex.marksObtained} / {ex.maxMarks} ({ex.percentage}%)</td>
                <td>
                  <span className={`pill ${ex.grade === 'F' ? 'pill-rose' : ex.grade.startsWith('A') ? 'pill-sage' : 'pill-amber'}`}>
                    {ex.grade}
                  </span>
                </td>
                <td>{ex.remark}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
