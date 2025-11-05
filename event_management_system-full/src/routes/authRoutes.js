const express = require("express");
const router = express.Router();
const {
  login,
  register,
  renderLogin,
  renderRegister,
  logout,
} = require("../controllers/authController");

// Render login page

// Render login/register page
router.get("/login", renderLogin);
router.get("/register", renderRegister);

router.post("/login", login);
router.post("/register", register);

// Logout route
router.get("/logout", logout);
router.post("/logout", logout);

module.exports = router;
