const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDB, sequelize } = require("./config/db");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to PostgreSQL
connectDB();

// Load models
require("./models/Booking");

// Sync models with DB (auto-create tables)
sequelize.sync()
  .then(() => console.log("Booking table created"))
  .catch((err) => console.error("Table creation failed:", err));

// Routes
app.get("/", (req, res) => {
  res.send("Hall Booking Backend Running");
});

app.use("/api/bookings", bookingRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
