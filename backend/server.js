
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const customerRoutes = require("./routes/customerroutes");
const repairRoutes = require("./routes/repairRoutes");
const inventoryRoutes = require("./routes/inventoryRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/customers", customerRoutes);
app.use("/api/repairs", repairRoutes);
app.use("/api/inventory", inventoryRoutes);

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Techtronics Repair Management API!",
    status: "Server is running",
    database: "Connected"
  });
});

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Techtronics server running on port ${PORT}`);
  });
};

startServer();
