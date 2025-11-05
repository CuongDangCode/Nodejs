const Event = require("../models/eventModel");
const Registration = require("../models/registrationModel");

exports.getAllEvents = async (req, res) => {
  try {
    const events = await Event.find();
    res.render("registerEvent", {
      events,
      user: req.user,
      error: null,
      success: null, // Thêm dòng này để tránh lỗi
    });
  } catch (error) {
    res.status(500).render("registerEvent", {
      events: [],
      user: req.user,
      error: "Server error.",
      success: null,
    });
  }
};

exports.getEventDetails = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).render("registerEvent", {
        events: [],
        user: req.user,
        error: "Event not found",
      });
    }
    // Count registrations
    const registeredCount = await Registration.countDocuments({
      eventId: event._id,
    });
    res.render("eventDetails", { event, registeredCount, user: req.user });
  } catch (error) {
    res.status(500).render("registerEvent", {
      events: [],
      user: req.user,
      error: "Server error",
    });
  }
};

exports.createEvent = async (req, res) => {
  try {
    const { name, description, date, location, capacity } = req.body;
    const event = await Event.create({
      name,
      description,
      date,
      location,
      capacity,
      createdBy: req.user._id,
    });
    res.redirect("/events");
  } catch (error) {
    res.status(500).render("registerEvent", {
      events: [],
      user: req.user,
      error: "Server error",
    });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.redirect("/events");
  } catch (error) {
    res.status(500).render("registerEvent", {
      events: [],
      user: req.user,
      error: "Server error",
    });
  }
};
