const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

// All routes are protected
router.get("/profile", protect, userController.getProfile);
router.put("/profile", protect, userController.updateProfile);
router.put("/change-password", protect, userController.changePassword);
router.delete("/delete", protect, userController.deleteAccount);

module.exports = router;