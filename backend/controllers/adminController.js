const User = require("../models/User");
const Event = require("../models/Event");
const Registration = require("../models/Registration");

// ==================== GET ALL USERS ====================
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });

    res.status(200).json({
      message: "Users fetched successfully",
      count: users.length,
      users,
    });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ==================== DELETE USER ====================
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await User.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "User deleted successfully" });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ==================== GET ALL EVENTS ====================
const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find()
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

// ==================== DELETE EVENT ====================
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    await Event.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Event deleted successfully" });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ==================== GET STATS ====================
const getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalStudents = await User.countDocuments({ role: "student" });
    const totalOrganizers = await User.countDocuments({ role: "organizer" });
    const totalEvents = await Event.countDocuments();
    const upcomingEvents = await Event.countDocuments({ status: "upcoming" });
    const completedEvents = await Event.countDocuments({ status: "completed" });
    const totalRegistrations = await Registration.countDocuments();

    res.status(200).json({
      message: "Stats fetched successfully",
      stats: {
        totalUsers,
        totalStudents,
        totalOrganizers,
        totalEvents,
        upcomingEvents,
        completedEvents,
        totalRegistrations,
      },
    });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = {
  getAllUsers,
  deleteUser,
  getAllEvents,
  deleteEvent,
  getStats,
};