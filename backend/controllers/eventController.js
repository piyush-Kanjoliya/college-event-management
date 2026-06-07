const Event = require("../models/Event");

// ==================== GET ALL EVENTS ====================
const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find({ isPublished: true })
      .populate("organizer", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Events fetched successfully",
      count: events.length,
      events,
    });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ==================== GET EVENT BY ID ====================
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate("organizer", "name email");

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json({
      message: "Event fetched successfully",
      event,
    });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ==================== CREATE EVENT ====================
const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      eventType,
      department,
      venue,
      date,
      startTime,
      endTime,
      registrationDeadline,
      maxParticipants,
      teamSize,
      prizeMoney,
      tags,
      isPublished,
    } = req.body;

    const event = await Event.create({
      title,
      description,
      category,
      eventType,
      organizer: req.user.id,
      department,
      venue,
      date,
      startTime,
      endTime,
      registrationDeadline,
      maxParticipants,
      teamSize,
      prizeMoney,
      tags,
      isPublished: isPublished ?? false,
    });

    res.status(201).json({
      message: "Event created successfully",
      event,
    });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ==================== UPDATE EVENT ====================
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // Check if the logged in user is the organizer
    if (event.organizer.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized to update this event" });
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Event updated successfully",
      event: updatedEvent,
    });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ==================== GET MY EVENTS (ORGANIZER) ====================
const getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({ organizer: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "Your events fetched successfully",
      count: events.length,
      events,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ==================== DELETE EVENT ====================
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    // Check if the logged in user is the organizer
    if (event.organizer.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized to delete this event" });
    }

    await Event.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Event deleted successfully" });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = {
  getAllEvents,
  getEventById,
  getMyEvents,
  createEvent,
  updateEvent,
  deleteEvent,
};