// Dữ liệu mẫu: nha sĩ và lịch làm việc theo ngày (giờ bắt đầu của mỗi khung 30 phút)
const dentists = [
  { id: 1, name: 'BS. Nguyễn Minh An', specialty: 'Nha tổng quát' },
  { id: 2, name: 'BS. Trần Thu Hà', specialty: 'Chỉnh nha' },
  { id: 3, name: 'BS. Lê Quốc Bảo', specialty: 'Nhổ răng khôn' },
];
const workingHours = ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '14:00', '14:30', '15:00', '15:30'];
const appointments = []; // { code, dentistId, date, time, fullName, phone }
module.exports = { dentists, workingHours, appointments };
