const mongoose = require('mongoose')

async function connectDB() {
    try {
       await mongoose.connect(`mongodb://localhost:27017/yakyo`);
        console.log('Database connected successfully!')
    } catch (error) {
        console.error(`Database connection error ${error.message}`)
        process.exit(1)
    }
}

module.exports = connectDB;