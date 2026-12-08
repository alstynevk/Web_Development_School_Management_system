const express = require('express');
const router = express.Router();
const { readDB, writeDB, computeGrade } = require('../utils/store');

// GET all exam results enriched with grades and student info
router.get('/', (req, res) => {
  const db = readDB();
  const studentMap = new Map(db.students.map((s) => [s.id, s]));

  const results = db.examinations
    .map((exam) => {
      const student = studentMap.get(exam.studentId);
      if (!student) return null;
      const percentage = Math.round((exam.marksObtained / exam.maxMarks) * 1000) / 10;
      const { grade, remark } = computeGrade(exam.marksObtained, exam.maxMarks);
      return {
        ...exam,
        admissionNo: student.admissionNo,
        fullName: student.fullName,
        gradeLevel: student.grade,
        section: student.section,
        percentage,
        grade,
        remark
      };
    })
    .filter(Boolean);

  res.json(results.sort((a, b) => b.id - a.id));
});

// POST record examination marks
router.post('/', (req, res) => {
  const db = readDB();
  const nextId = db.examinations.length ? Math.max(...db.examinations.map((e) => e.id)) + 1 : 1;

  const entry = {
    id: nextId,
    studentId: Number(req.body.studentId),
    term: req.body.term || 'Mid-Term 2026',
    subject: req.body.subject,
    maxMarks: Number(req.body.maxMarks || 100),
    marksObtained: Number(req.body.marksObtained)
  };

  db.examinations.push(entry);
  writeDB(db);
  res.status(201).json(entry);
});

module.exports = router;
