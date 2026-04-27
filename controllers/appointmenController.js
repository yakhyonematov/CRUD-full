const Appointment = require('../models/Appointment')

//----------------  [READ]  GET ALL APPOIONTMENT ------------------

exports.getAppointments = async (_req, res) => {
    try{
        const appointment = await Appointment.find()
        res.status(200).json(appointment)
        if (!book) {
      return res.status(404).json({
        message: "Book not found"})
    };
    } catch(error) {
        res.status(500).json({
            message: `Error in getAppointments ${error.message}`
        })
    }
};

//--------------- FIND BY ID ---------------------

exports.findAppointment = async (req, res) => {
    try {
        const appointmentId = req.params.id
        const appointment = await Appointment.findById(appointmentId)

        if(!appointment) {
            return res.status(404).json(`appintment not found`)
        }
        res.status(200).json(appointment)
    } catch(error) {
         res.status(500).json({
           message: `Error in findAppointments ${error.message}`,
         });
    }
}


//--------------- CREATE --------------------

exports.createAppointment = async (req, res) => {
    try {
        const newAppointment = await Appointment.create(req.body)
        res.status(201).json(newAppointment)
    } catch(error) {
        res.status(400).json({
        message: `Error is going on createAppointment:  ${error.message}`,
        });
    }
};

//------------------- UPDATE --------------------------
exports.updateAppointment = async (req, res) => {
    try {
        const updateAppointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            req.body, 
            {new: true}
            )
        res.status(200).json(updateAppointment);
    } catch(error) {
         res.status(500).json({
           message: `Error is going on updateAppointment: ${error.message}`,
         });
    }
}

// ------------------ DELETE ----------------------

exports.deleteAppointment = async (req, res) => {
    try {
        await Appointment.findByIdAndDelete(req.params.id)
        res.status(204).json({
            message: `User deleted successfully`
        })
    } catch (error) {
        res.status(500).json({
          message: `Error in deleteAppointments. USER NOT FOUND! : ${error.message}`,
        });
    }
}


