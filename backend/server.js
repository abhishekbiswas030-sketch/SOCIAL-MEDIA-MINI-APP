const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");
const posts = require("./routes/posts");

const app = express();
connectDB();

app.use(cors());
app.use(express.json());
app.use("/api", posts);

// API routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/posts", require("./routes/posts"));

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// Fallback to index.html for unknown routes (if needed for SPA)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
