require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const applicationRoutes = require("./routes/applicationRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());
app.use("/api/applications", applicationRoutes);

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Placement Tracker API is running",
  });
});

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();