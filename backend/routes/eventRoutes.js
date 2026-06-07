const express = require("express");
const router = express.Router();
const eventController = require("../controllers/eventController");
const { protect } = require("../middleware/authMiddleware");
const { roleMiddleware } = require("../middleware/roleMiddleware");

// Public routes
router.get("/", eventController.getAllEvents);

// Organizer routes (before /:id to avoid conflict)
router.get("/organizer/my", protect, roleMiddleware("organizer", "admin"), eventController.getMyEvents);

router.get("/:id", eventController.getEventById);

// Protected routes (organizer and admin only)
router.post("/", protect, roleMiddleware("organizer", "admin"), eventController.createEvent);
router.put("/:id", protect, roleMiddleware("organizer", "admin"), eventController.updateEvent);
router.delete("/:id", protect, roleMiddleware("organizer", "admin"), eventController.deleteEvent);

module.exports = router;