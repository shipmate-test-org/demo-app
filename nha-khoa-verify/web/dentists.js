// Trang danh sách nha sĩ: hiện nha sĩ kèm chuyên môn, chọn nha sĩ + ngày để xem khung giờ còn trống
const list = document.getElementById('dentists');
const dateInput = document.getElementById('date');
dateInput.valueAsDate = new Date();

async function loadDentists() {
  const dentists = await (await fetch('/api/dentists')).json();
  list.innerHTML = dentists.map(d => `<li><button data-id="${d.id}">${d.name}</button> <small>${d.specialty}</small></li>`).join('');
}

list.addEventListener('click', async e => {
  const id = e.target.dataset.id;
  if (!id) return;
  const data = await (await fetch(`/api/dentists/${id}/slots?date=${dateInput.value}`)).json();
  document.getElementById('slots').hidden = false;
  document.getElementById('slots-title').textContent = `Giờ còn trống ngày ${data.date}`;
  document.getElementById('slot-list').innerHTML = data.freeSlots.length
    ? data.freeSlots.map(t => `<span class="slot">${t}</span>`).join(' ')
    : 'Nha sĩ đã kín lịch ngày này';
});

loadDentists();
