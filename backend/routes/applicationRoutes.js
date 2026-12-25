const express = require("express");
const router = express.Router();

const {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} = require("../controllers/applicationController");

// Get all applications
router.get("/", getApplications);

// Add an application
router.post("/", createApplication);

// Update an application
router.put("/:id", updateApplication);

// Delete an application
router.delete("/:id", deleteApplication);

module.exports = router;