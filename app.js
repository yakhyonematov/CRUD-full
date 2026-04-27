const express = require('express');
const connectDB = require('./config/db')
require("dotenv").config();
const appointmentRoutes = require('./routes/appointmentRoutes')
const app = express()

//---------------   PORT  --------------------
const PORT = process.env.PORT

// ------ INITIALIZE TO DB CONNECTION ---------
connectDB()

//-------------------------------  MIDDLEWARE  ---------------------------------
app.use(express.json())
app.use('/', appointmentRoutes)



app.listen(PORT, () => {
    console.log(`Server is running on ${PORT} - port`)
})






