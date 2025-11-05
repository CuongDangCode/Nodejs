const User = require("../models/userModel");

// Middleware: Kiểm tra đăng nhập qua session
const protect = async (req, res, next) => {
  if (req.session && req.session.user) {
    req.user = req.session.user;
    return next();
  }
  return res.redirect("/auth/login");
};

// Middleware: Phân quyền theo role
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).render("login", { error: "Access denied", user: null });
    }
    next();
  };
};

module.exports = { protect, authorize };
