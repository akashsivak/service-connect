const express = require("express")
const dotenv = require("dotenv")
const connectDB = require("./config/db")
const cors = require("cors")
const authRoutes = require("./routes/authRoutes")
dotenv.config();


const app = express();
app.use(cors());
app.use(express.json())
app.use("/api/auth",authRoutes)
connectDB();

const PORT = process.env.PORT || 5000


app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`);
});