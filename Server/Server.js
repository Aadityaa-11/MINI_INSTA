const express = require("express")
const app = express()
// middleware to parse json request
app.use(express.json())
// app.use(cookieParser());


const {dbconnect} = require("./Config/Database")
dbconnect()

require("dotenv").config()
const PORT = process.env.PORT || 5000

// app.get("/", (req, res) => {
// 	return res.json({
// 		success:true,
// 		message:'Your server is up and running.... and i am adi who is making this project'
// 	});
// });
const AuthRoute = require("./Routes/Auth")
app.use("/api/Auth" , AuthRoute )
app.use("/api/User", require("./Routes/User"));
app.use("/api/Posts", require("./Routes/Post"));

app.listen( PORT , () => (
    console.log(`Server is renning at ${PORT}`)
))




