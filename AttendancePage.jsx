import React, { useState } from 'react';
import { request } from '../services/api';

export default function AttendancePage({ students, attendance, onRefresh }) {
  const [selectedDate, setSelectedDate] = useState('2026-12-08');

  const statusMap = new Map(
    attendance
      .filter((a) => a.date === selectedDate)
      .map((a) => [a.studentId, a])
  );

  const markStatus = async (studentId, status) => {
    await request('/attendance', {
      method: 'POST',
      body: JSON.stringify({ studentId, date: selectedDate, status, note: status === 'Present' ? 'On time' : 'Updated via roll call' })
    });
    onRefresh();
  };

  return (
    <div className="card">
      <div className="card-header">
        <div>
          <h2 className="card-title">Daily Class Roll Call</h2>
          <p className="page-meta">Click a status button to record or update attendance instantaneously.</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>Roll Call Date:</label>
          <input type="date" style={{ width: '170px' }} value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
        </div>
      </div>

      <table>
        <thead>
          <tr><th>Admission No</th><th>Student Name</th><th>Class</th><th>Current Status</th><th>Quick Mark</th></tr>
        </thead>
        <tbody>
          {students.map((s) => {
            const record = statusMap.get(s.id);
            const current = record ? record.status : 'Unmarked';
            const pillClass =
              current === 'Present' ? 'pill-sage' : current === 'Late' ? 'pill-amber' : current === 'Absent' ? 'pill-rose' : 'pill-gold';

            return (
              <tr key={s.id}>
                <td><strong>{s.admissionNo}</strong></td>
                <td>{s.fullName}</td>
                <td>{s.grade} — {s.section}</td>
                <td><span className={`pill ${pillClass}`}>{current}</span></td>
                <td>
                  <div className="toggle-group">
                    {['Present', 'Late', 'Absent'].map((st) => (
                      <button
                        key={st}
                        className={`toggle-btn ${current === st ? `active-${st}` : ''}`}
                        onClick={() => markStatus(s.id, st)}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
