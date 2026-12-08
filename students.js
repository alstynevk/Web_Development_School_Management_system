const express = require('express');
const router = express.Router();
const { readDB, writeDB } = require('../utils/store');

// GET all student records (supports ?grade= and ?q= search)
router.get('/', (req, res) => {
  const db = readDB();
  let list = [...db.students];

  if (req.query.grade && req.query.grade !== 'All') {
    list = list.filter((s) => s.grade === req.query.grade);
  }
  if (req.query.q) {
    const q = req.query.q.toLowerCase();
    list = list.filter(
      (s) =>
        s.fullName.toLowerCase().includes(q) ||
        s.admissionNo.toLowerCase().includes(q) ||
        s.guardianName.toLowerCase().includes(q)
    );
  }

  res.json(list.sort((a, b) => b.id - a.id));
});

// POST enroll new student
router.post('/', (req, res) => {
  const db = readDB();
  const nextId = db.students.length ? Math.max(...db.students.map((s) => s.id)) + 1 : 1;

  const newStudent = {
    id: nextId,
    admissionNo: req.body.admissionNo || `VRT-2026-${100 + nextId}`,
    fullName: req.body.fullName,
    grade: req.body.grade,
    section: req.body.section || 'A',
    house: req.body.house || 'Emerald',
    guardianName: req.body.guardianName,
    guardianPhone: req.body.guardianPhone,
    status: 'Enrolled'
  };

  db.students.push(newStudent);
  writeDB(db);
  res.status(201).json(newStudent);
});

// DELETE remove student and cascading records
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const db = readDB();
  db.students = db.students.filter((s) => s.id !== id);
  db.attendance = db.attendance.filter((a) => a.studentId !== id);
  db.examinations = db.examinations.filter((e) => e.studentId !== id);
  writeDB(db);
  res.json({ message: 'Student record deleted' });
});

module.exports = router;
