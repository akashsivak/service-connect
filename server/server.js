const express = require("express")
const dotenv = require("dotenv")
const connectDB = require("./config/db")
const cors = require("cors")
const authRoutes = require("./routes/authRoutes")
const profileRoutes = require("./routes/profileRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
dotenv.config();


const app = express();
app.use(cors());
app.use(express.json())
app.use("/api/auth",authRoutes);
app.use("/api",profileRoutes);
app.use("/api/services",serviceRoutes);
connectDB();

const PORT = process.env.PORT || 5000


app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`);
});