require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/auth");
const doctorRoutes = require("./routes/doctor");
const appointmentRoutes = require("./routes/appointment");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/", authRoutes);
app.use("/", doctorRoutes);
app.use("/", appointmentRoutes);

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});