const Registration = require("../models/registrationModel");
const User = require("../models/userModel");
const Event = require("../models/eventModel");

const registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.body;
    const studentId = req.user._id;

    // Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).render("registerEvent", {
        events: await Event.find(),
        user: req.user,
        error: "Event not found.",
        success: null,
      });
    }

    // Check if already registered
    const existingRegistration = await Registration.findOne({
      studentId,
      eventId,
    });
    if (existingRegistration) {
      return res.status(400).render("registerEvent", {
        events: await Event.find(),
        user: req.user,
        error: "You have already registered for this event.",
        success: null,
      });
    }

    // Check event capacity
    const currentRegistrations = await Registration.countDocuments({ eventId });
    if (currentRegistrations >= event.capacity) {
      return res.status(400).render("registerEvent", {
        events: await Event.find(),
        user: req.user,
        error: "Event has reached maximum capacity.",
        success: null,
      });
    }

    await Registration.create({
      studentId,
      eventId,
      registrationDate: new Date(),
    });

    return res.status(201).render("registerEvent", {
      events: await Event.find(),
      user: req.user,
      error: null,
      success: "Registration successful!",
    });
  } catch (error) {
    res.status(500).render("registerEvent", {
      events: await Event.find(),
      user: req.user,
      error: "Server error.",
      success: null,
    });
  }
};

const unregisterFromEvent = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.registrationId);
    if (!registration) {
      return res.status(404).render("registerEvent", {
        events: [],
        user: req.user,
        error: "Registration not found",
      });
    }
    if (registration.studentId.toString() !== req.user._id.toString()) {
      return res.status(403).render("registerEvent", {
        events: [],
        user: req.user,
        error: "Not authorized to delete this registration",
      });
    }
    await Registration.findByIdAndDelete(req.params.registrationId);
    res.redirect("/events");
  } catch (error) {
    res.status(500).render("registerEvent", {
      events: [],
      user: req.user,
      error: "Server error",
    });
  }
};

// @desc    Get all registrations (paginated)
// @route   GET /listRegistrations
// @access  Private (Admin)
const getRegistrations = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const registrations = await Registration.find()
      .skip(skip)
      .limit(limit)
      .sort({ registrationDate: -1 })
      .populate("studentId", "username email")
      .populate("eventId", "name description date");

    const total = await Registration.countDocuments();

    res.render("listRegistrations", {
      registrations,
      page,
      pages: Math.ceil(total / limit),
      user: req.user,
    });
  } catch (error) {
    res.status(500).render("listRegistrations", {
      registrations: [],
      user: req.user,
      error: "Server error",
    });
  }
};

const getRegistrationsByDate = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    let error = null;
    let registrations = [];
    if (!startDate || !endDate) {
      error = "Please select both start and end dates.";
      return res.render("searchRegistrations", {
        registrations,
        error,
        user: req.user,
      });
    }
    if (new Date(startDate) > new Date(endDate)) {
      error = "Start date must be before or equal to end date.";
      return res.render("searchRegistrations", {
        registrations,
        error,
        user: req.user,
      });
    }
    let start = new Date(startDate);
    let end = new Date(endDate);
    // Nếu chỉ nhập ngày (yyyy-mm-dd), set giờ startDate thành 00:00:00.000 và endDate thành 23:59:59.999
    if (startDate && startDate.length === 10) {
      start.setHours(0, 0, 0, 0);
    }
    if (endDate && endDate.length === 10) {
      end.setHours(23, 59, 59, 999);
    }
    registrations = await Registration.find({
      registrationDate: {
        $gte: start,
        $lte: end,
      },
    })
      .sort({ registrationDate: -1 })
      .populate("studentId", "username email")
      .populate("eventId", "name description date");
    if (registrations.length === 0) {
      error = "No registrations found in the specified date range.";
    }
    res.render("searchRegistrations", { registrations, error, user: req.user });
  } catch (error) {
    res.render("searchRegistrations", {
      registrations: [],
      error: "Server error!",
      user: req.user,
    });
  }
};

module.exports = {
  registerForEvent,
  unregisterFromEvent,
  getRegistrations,
  getRegistrationsByDate,
};
