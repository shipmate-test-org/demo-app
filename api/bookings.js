// Online booking: receives the customer's booking and stores it. A table can be booked once per time slot.
const bookings = []

function createBooking({ slot, tableId, name, phone }) {
  if (!slot || !tableId || !name || !phone) throw new Error('slot, tableId, name and phone are required.')
  if (bookings.some((b) => b.slot === slot && b.tableId === tableId)) throw new Error('This table is already booked.')
  const booking = { id: bookings.length + 1, slot, tableId, name, phone }
  bookings.push(booking)
  return booking
}

// POST /api/bookings
function handle(req, res) {
  let body = ''
  req.on('data', (chunk) => (body += chunk))
  req.on('end', () => {
    res.setHeader('Content-Type', 'application/json')
    try {
      res.statusCode = 201
      res.end(JSON.stringify(createBooking(JSON.parse(body))))
    } catch (error) {
      res.statusCode = 400
      res.end(JSON.stringify({ error: error.message }))
    }
  })
}

module.exports = { handle, createBooking }
