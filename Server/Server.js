const express = require("express")
const app = express()
// middleware to parse json request
app.use(express.json())
// app.use(cookieParser());


const {dbconnect} = require("./Config/Database")
dbconnect()

require("dotenv").config()
const PORT = process.env.PORT || 5000
const cors = require("cors");
// ✅ CORS CONFIG
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true,
   
  })
);

const path = require("path");

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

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







