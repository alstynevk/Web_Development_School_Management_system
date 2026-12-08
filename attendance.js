const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../utils/store');

// GET attendance logs joined with student details
router.get('/', (req, res) => {
  const db = readDB();
  const studentMap = new Map(db.students.map((s) => [s.id, s]));

  let records = db.attendance
    .map((a) => {
      const student = studentMap.get(a.studentId);
      if (!student) return null;
      return {
        ...a,
        admissionNo: student.admissionNo,
        fullName: student.fullName,
        grade: student.grade,
        section: student.section
      };
    })
    .filter(Boolean);

  if (req.query.date) {
    records = records.filter((r) => r.date === req.query.date);
  }
  res.json(records.sort((a, b) => b.id - a.id));
});

// POST upsert daily attendance for a student
router.post('/', (req, res) => {
  const { studentId, date, status, note } = req.body;
  const db = readDB();
  const sId = Number(studentId);

  const existing = db.attendance.find((a) => a.studentId === sId && a.date === date);
  if (existing) {
    existing.status = status;
    existing.note = note || '';
    writeDB(db);
    return res.json(existing);
  }

  const nextId = db.attendance.length ? Math.max(...db.attendance.map((a) => a.id)) + 1 : 1;
  const entry = { id: nextId, studentId: sId, date, status, note: note || '' };
  db.attendance.push(entry);
  writeDB(db);
  res.status(201).json(entry);
});

module.exports = router;
