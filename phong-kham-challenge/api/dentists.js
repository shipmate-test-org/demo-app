// API lịch làm việc nha sĩ
// GET /api/dentists                     -> danh sách nha sĩ (tên, chuyên môn)
// GET /api/dentists/:id/slots?date=...  -> các khung giờ còn trống của nha sĩ trong ngày
const express = require('express');
const { dentists, workingHours, appointments } = require('./data');
const router = express.Router();

router.get('/', (req, res) => {
  res.json(dentists.map(d => ({ id: d.id, name: d.name, specialty: d.specialty })));
});

router.get('/:id/slots', (req, res) => {
  const dentist = dentists.find(d => d.id === Number(req.params.id));
  if (!dentist) return res.status(404).json({ error: 'Không tìm thấy nha sĩ' });
  const date = req.query.date;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) return res.status(400).json({ error: 'Ngày phải có dạng YYYY-MM-DD' });
  const booked = appointments.filter(a => a.dentistId === dentist.id && a.date === date).map(a => a.time);
  res.json({ dentistId: dentist.id, date, freeSlots: workingHours.filter(t => !booked.includes(t)) });
});

module.exports = router;
