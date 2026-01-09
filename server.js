const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const cors = require("cors");

const authRoutes = require("./src/routes/auth.route");
const weatherRoutes = require("./src/routes/weather.route");

const app = express();
const port = process.env.PORT || 3000;
const mongoUri = process.env.MONGO_URI;

/**
 * Middleware
 */
app.use(cors({
    origin: "http://example.com",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 200, // Fixed typo: optionsSucessStatus -> optionsSuccessStatus
    maxAge: 86400,
    preflightContinue: false,
}));

app.use(express.json()); // Keep this AFTER cors

// Add error handler for JSON parsing
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ 
            message: 'Invalid JSON format', 
            error: err.message 
        });
    }
    next();
});

/**
 * Routes
 */
app.use("/auth", authRoutes);
app.use("/weather", weatherRoutes);

/**
 * DB + Server
 */
mongoose
  .connect(mongoUri)
  .then(() => {
    console.log("MongoDB connected");

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch((err) => console.error("MongoDB connection error:", err));