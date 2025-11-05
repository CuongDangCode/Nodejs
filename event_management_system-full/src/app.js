require("dotenv").config();
const express = require("express");
const cors = require("cors");
const session = require("express-session");
const path = require("path");
const { connectDB } = require("./config/db");

// Import routes
const authRoutes = require("./routes/authRoutes");
const registrationRoutes = require("./routes/registrationRoutes");
const eventRoutes = require("./routes/eventRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "secret",
    resave: false,
    saveUninitialized: false,
  })
);

// Set view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views"));
app.use(express.static(path.join(__dirname, "../public")));

// Route cho trang chủ
app.get("/", (req, res) => {
  if (req.session && req.session.user) {
    if (req.session.user.role === "admin") {
      return res.redirect("/registrations/listRegistrations");
    } else {
      return res.redirect("/events");
    }
  }
  res.redirect("/auth/login");
});

// Routes
app.use("/auth", authRoutes);
app.use("/registrations", registrationRoutes);
app.use("/events", eventRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render("error", { error: "Something went wrong!" });
});

// Connect to MongoDB
connectDB().catch((err) => console.error("MongoDB connection error:", err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
