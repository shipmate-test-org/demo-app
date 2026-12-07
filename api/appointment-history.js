// GET /api/patients/:patientId/appointments
export async function getAppointmentHistory(req, res, db) {
  const rows = await db.query(
    'SELECT id, doctor_name, starts_at, status FROM appointments WHERE patient_id = $1 ORDER BY starts_at DESC',
    [req.params.patientId],
  )
  res.json(rows)
}
