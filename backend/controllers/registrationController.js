const Registration = require("../models/Registration");
const Event = require("../models/Event");

// ==================== REGISTER FOR EVENT ====================
const registerForEvent = async (req, res) => {
  try {
    const { eventId, registrationType, teamName, teamMembers } = req.body;

    // Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // Check if registration deadline has passed
    if (new Date() > new Date(event.registrationDeadline)) {
      return res.status(400).json({ message: "Registration deadline has passed" });
    }

    // Check if already registered
    const alreadyRegistered = await Registration.findOne({
      event: eventId,
      student: req.user.id,
    });
    if (alreadyRegistered) {
      return res.status(400).json({ message: "Already registered for this event" });
    }

    // Check if max participants reached
    const totalRegistrations = await Registration.countDocuments({ event: eventId });
    if (totalRegistrations >= event.maxParticipants) {
      return res.status(400).json({ message: "Event is full" });
    }

    // Create registration
    const registration = await Registration.create({
      event: eventId,
      student: req.user.id,
      registrationType: registrationType || "individual",
      teamName: teamName || "",
      teamMembers: teamMembers || [],
    });

    res.status(201).json({
      message: "Registered successfully",
      registration,
    });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ==================== GET MY REGISTRATIONS ====================
const getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ student: req.user.id })
      .populate("event", "title date venue status category")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Registrations fetched successfully",
      count: registrations.length,
      registrations,
    });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ==================== GET EVENT REGISTRATIONS ====================
const getEventRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ event: req.params.eventId })
      .populate("student", "name email department")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Event registrations fetched successfully",
      count: registrations.length,
      registrations,
    });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ==================== UPDATE REGISTRATION STATUS ====================
const updateRegistrationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const registration = await Registration.findById(req.params.id);
    if (!registration) {
      return res.status(404).json({ message: "Registration not found" });
    }

    registration.status = status;
    await registration.save();

    res.status(200).json({
      message: "Registration status updated",
      registration,
    });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ==================== CANCEL REGISTRATION ====================
const cancelRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);

    if (!registration) {
      return res.status(404).json({ message: "Registration not found" });
    }

    // Only the student who registered can cancel
    if (registration.student.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized to cancel this registration" });
    }

    await Registration.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Registration cancelled successfully" });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = {
  registerForEvent,
  getMyRegistrations,
  getEventRegistrations,
  updateRegistrationStatus,
  cancelRegistration,
};