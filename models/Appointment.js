const mongoose = require('mongoose')

const appointmentSchema = new mongoose.Schema({
//   id: {type: Number, required: true},
  name: { type: String, required: true },
  service: { type: String, required: true },
  date: { type: Date, required: true, default: Date.now},
  duration: { type: Number, required: true },
  status: { type: String, required: true },
});

// ------------- O'ZGARUVCHIGA SAQLAB OLIB EXPRORT QILMOQDAMAN -------------
const Appointment = mongoose.model('Appointment', appointmentSchema);
module.exports = Appointment;
