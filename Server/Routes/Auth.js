const express = require("express")
const { Signup, Login } = require("../Controller/AuthN")
const upload = require("../Middleware/upload")
const router = express.Router()

router.post("/SignUp" ,upload.single("ProfilePic") ,  Signup)
router.post("/Login" , Login)

module.exports = router 

