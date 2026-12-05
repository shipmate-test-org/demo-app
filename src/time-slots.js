// Manage dental clinic appointment time slots: open slots, close slots, and list the free ones for a day.
const slots = new Map()

const key = (dentistId, startsAt) => `${dentistId}|${startsAt}`

function openSlot(dentistId, startsAt, minutes = 30) {
  const k = key(dentistId, startsAt)
  if (slots.has(k)) throw new Error('This time slot already exists.')
  slots.set(k, { dentistId, startsAt, minutes, status: 'open' })
  return slots.get(k)
}

function closeSlot(dentistId, startsAt) {
  const slot = slots.get(key(dentistId, startsAt))
  if (!slot) throw new Error('Time slot not found.')
  slot.status = 'closed'
  return slot
}

function listFreeSlots(day, dentistId) {
  return [...slots.values()]
    .filter((s) => s.status === 'open' && s.startsAt.startsWith(day) && (!dentistId || s.dentistId === dentistId))
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt))
}

module.exports = { openSlot, closeSlot, listFreeSlots }
