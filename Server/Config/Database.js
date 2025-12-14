const mongoose = require("mongoose")
require("dotenv").config()

exports.dbconnect = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL)
    console.log("Database connected successfully")
  } 
  catch (error) {
    console.log("Issue in DB connection")
    console.error(error.message)
    process.exit(1)
  }
}
