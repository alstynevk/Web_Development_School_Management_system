import React, { useState } from 'react';
import { request } from '../services/api';

export default function StudentRecords({ students, onRefresh }) {
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('All');
  const [form, setForm] = useState({
    admissionNo: '', fullName: '', grade: 'Grade 10', section: 'A',
    house: 'Emerald', guardianName: '', guardianPhone: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await request('/students', { method: 'POST', body: JSON.stringify(form) });
    setForm({ admissionNo: '', fullName: '', grade: 'Grade 10', section: 'A', house: 'Emerald', guardianName: '', guardianPhone: '' });
    onRefresh();
  };

  const handleDelete = async (id) => {
    await request(`/students/${id}`, { method: 'DELETE' });
    onRefresh();
  };

  const filtered = students.filter((s) => {
    const matchesGrade = gradeFilter === 'All' || s.grade === gradeFilter;
    const matchesSearch =
      s.fullName.toLowerCase().includes(search.toLowerCase()) ||
      s.admissionNo.toLowerCase().includes(search.toLowerCase());
    return matchesGrade && matchesSearch;
  });

  return (
    <>
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Register New Student Record</h2>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <input placeholder="Admission No (auto if blank)" value={form.admissionNo} onChange={(e) => setForm({ ...form, admissionNo: e.target.value })} />
            <input required placeholder="Student Full Name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
            <select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })}>
              <option>Grade 8</option><option>Grade 9</option><option>Grade 10</option><option>Grade 11</option><option>Grade 12</option>
            </select>
            <select value={form.section} onChange={(e) => setForm({ ...form, section: e.target.value })}>
              <option>A</option><option>B</option><option>C</option>
            </select>
            <select value={form.house} onChange={(e) => setForm({ ...form, house: e.target.value })}>
              <option>Emerald</option><option>Sapphire</option><option>Amber</option><option>Crimson</option>
            </select>
            <input required placeholder="Parent / Guardian Name" value={form.guardianName} onChange={(e) => setForm({ ...form, guardianName: e.target.value })} />
            <input required placeholder="Guardian Contact No." value={form.guardianPhone} onChange={(e) => setForm({ ...form, guardianPhone: e.target.value })} />
          </div>
          <button type="submit" className="btn-primary">+ Add Student Record</button>
        </form>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Student Directory ({filtered.length})</h2>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input style={{ width: '220px' }} placeholder="Search name or ID..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <select style={{ width: '140px' }} value={gradeFilter} onChange={(e) => setGradeFilter(e.target.value)}>
              <option value="All">All Grades</option>
              <option>Grade 8</option><option>Grade 9</option><option>Grade 10</option><option>Grade 11</option><option>Grade 12</option>
            </select>
          </div>
        </div>
        <table>
          <thead>
            <tr><th>Admission No</th><th>Student Name</th><th>Class</th><th>House</th><th>Parent / Guardian</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id}>
                <td><strong>{s.admissionNo}</strong></td>
                <td>{s.fullName}</td>
                <td>{s.grade} — {s.section}</td>
                <td><span className="pill pill-gold">{s.house}</span></td>
                <td>{s.guardianName}<br /><small style={{ color: '#6b6560' }}>{s.guardianPhone}</small></td>
                <td><span className="pill pill-sage">{s.status}</span></td>
                <td><button className="btn-danger" onClick={() => handleDelete(s.id)}>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
