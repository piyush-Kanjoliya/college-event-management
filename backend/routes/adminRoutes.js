const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");
const { roleMiddleware } = require("../middleware/roleMiddleware");

// All routes are protected and admin only
router.get("/users", protect, roleMiddleware("admin"), adminController.getAllUsers);
router.delete("/users/:id", protect, roleMiddleware("admin"), adminController.deleteUser);
router.get("/events", protect, roleMiddleware("admin"), adminController.getAllEvents);
router.delete("/events/:id", protect, roleMiddleware("admin"), adminController.deleteEvent);
router.get("/stats", protect, roleMiddleware("admin"), adminController.getStats);

module.exports = router;