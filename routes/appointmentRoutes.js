const express = require('express')
const router = express.Router()
const appointmentController = require('../controllers/appointmenController')
const validate = require("../middleware/validation");
const { appointmentSchema } = require("../schema/appointmentSchema");

router.get('/', appointmentController.getAppointments);
router.get('/appointments/:id', appointmentController.findAppointment)
router.put('/appointments/:id', appointmentController.updateAppointment)
router.delete('/appointments/:id', appointmentController.deleteAppointment)
router.post(
  "/appointments",
  validate(appointmentSchema),
  appointmentController.createAppointment
);

module.exports = router