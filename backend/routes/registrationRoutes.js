const express = require("express");
const router = express.Router();
const registrationController = require("../controllers/registrationController");
const { protect } = require("../middleware/authMiddleware");
const { roleMiddleware } = require("../middleware/roleMiddleware");

// Student routes
router.post("/", protect, roleMiddleware("student"), registrationController.registerForEvent);
router.get("/my", protect, registrationController.getMyRegistrations);
router.delete("/:id", protect, registrationController.cancelRegistration);

// Organizer routes
router.get("/:eventId", protect, roleMiddleware("organizer", "admin"), registrationController.getEventRegistrations);
router.put("/:id/status", protect, roleMiddleware("organizer", "admin"), registrationController.updateRegistrationStatus);

module.exports = router;