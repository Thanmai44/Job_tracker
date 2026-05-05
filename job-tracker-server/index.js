require('dotenv').config();
const express = require('express');
// const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require("./routes/authRoutes");
const jobRoutes = require('./routes/jobRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
const cors = require("cors");

app.use(cors({
  origin: "https://job-tracker-frontend-h0ew.onrender.com",
  credentials: true
}));
app.use(express.json());
app.use("/auth", authRoutes);

connectDB();

app.use('/jobs', jobRoutes);

app.get('/', (req, res) => {
    res.json({ message: "API running" });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});