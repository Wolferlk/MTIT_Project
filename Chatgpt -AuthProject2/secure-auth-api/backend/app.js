const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const errorHandler = require("./middleware/error.middleware");

const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors({
  origin: "*", // adjust for production
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use(limiter);

app.use(express.json());

// Routes
app.use("/api/v1/auth", require("./routes/auth.routes"));

// Centralized error handler
app.use(errorHandler);

module.exports = app;
