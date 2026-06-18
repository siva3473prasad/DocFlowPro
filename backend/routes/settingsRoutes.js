const express = require("express");

const {
  systemReset
} = require("../controllers/settingsController");

const {
  verifyToken
} = require("../middleware/authMiddleware");

const router = express.Router();

router.delete(
  "/system-reset",
  verifyToken,
  systemReset
);

module.exports = router;