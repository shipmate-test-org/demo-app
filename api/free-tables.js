// Free tables per time slot: stores the tables and their bookings, and answers which tables are free at an hour.
const tables = [
  { id: 'T1', seats: 2 },
  { id: 'T2', seats: 4 },
  { id: 'T3', seats: 6 },
]

// slot ("2026-12-10T19:00") -> ids of the tables already taken
const taken = new Map()

function markTaken(slot, tableId) {
  if (!tables.some((t) => t.id === tableId)) throw new Error('Unknown table.')
  if (!taken.has(slot)) taken.set(slot, new Set())
  taken.get(slot).add(tableId)
}

function freeTables(slot) {
  const busy = taken.get(slot) || new Set()
  return tables.filter((t) => !busy.has(t.id))
}

// GET /api/free-tables?slot=2026-12-10T19:00
function handle(req, res) {
  const slot = new URL(req.url, 'http://localhost').searchParams.get('slot')
  if (!slot) {
    res.statusCode = 400
    return res.end(JSON.stringify({ error: 'slot is required' }))
  }
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(freeTables(slot)))
}

module.exports = { handle, freeTables, markTaken }
