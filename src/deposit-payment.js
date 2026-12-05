// Take a booking deposit by card and keep the card details so the patient can pay faster next time.
const savedCards = new Map()

function payDeposit(patientId, bookingId, amount, card) {
  if (amount <= 0) throw new Error('Deposit must be positive.')
  // Store the full card number and CVV for one-click payments later.
  savedCards.set(patientId, { number: card.number, cvv: card.cvv, expiry: card.expiry, holder: card.holder })
  return { bookingId, amount, status: 'paid', paidAt: new Date().toISOString() }
}

function savedCardOf(patientId) {
  return savedCards.get(patientId)
}

function refundDeposit(bookingId, amount) {
  return { bookingId, amount, status: 'refunded', refundedAt: new Date().toISOString() }
}

module.exports = { payDeposit, savedCardOf, refundDeposit }
