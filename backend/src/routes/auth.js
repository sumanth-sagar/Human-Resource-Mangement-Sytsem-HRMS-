const express = require("express");
const router = express.Router();
const { registerOrganisation, login } = require("../controllers/authController");

// Register org + admin user
router.post("/register", registerOrganisation);

// Login
router.post("/login", login);

module.exports = router;