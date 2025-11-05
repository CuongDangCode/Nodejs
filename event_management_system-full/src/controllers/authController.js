const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const bcrypt = require("bcrypt");

const renderLogin = (req, res) => {
  res.render("login", { error: null, user: null });
};

const renderRegister = (req, res) => {
  res.render("register", { error: null, user: null });
};

const register = async (req, res) => {
  try {
    const { username, password, email, role } = req.body;
    const allowedRoles = ["admin", "student"];
    if (!allowedRoles.includes(role)) {
      return res
        .status(400)
        .render("register", { error: "Role not allowed", user: null });
    }
    const userExists = await User.findOne({ username });
    if (userExists) {
      return res
        .status(400)
        .render("register", { error: "User already exists", user: null });
    }
    const user = await User.create({
      username,
      password,
      email,
      role,
    });
    res.redirect("/auth/login");
  } catch (error) {
    res.status(500).render("register", { error: "Server error", user: null });
  }
};

const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) {
      return res
        .status(401)
        .render("login", { error: "User not found", user: null });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .render("login", { error: "Incorrect password", user: null });
    }
    req.session.user = {
      _id: user._id,
      username: user.username,
      role: user.role,
    };
    if (user.role === "admin") {
      return res.redirect("/registrations/listRegistrations");
    } else {
      return res.redirect("/events");
    }
  } catch (error) {
    res.status(500).render("login", { error: "Server error", user: null });
  }
};

const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res
        .status(500)
        .render("login", { error: "Could not log out", user: null });
    }
    res.clearCookie("connect.sid");
    res.redirect("/auth/login");
  });
};

module.exports = { login, register, renderLogin, renderRegister, logout };
