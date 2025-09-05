const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");

router.post("/register", async (req, res) => {
  const { username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  try {
    const newUser = new User({ username, password: hashed });
    await newUser.save();
    res.json({ msg: "User registered!" });
  } catch (err) {
    res.status(400).json({ error: "User already exists" });
  }
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });

  if (user && (await bcrypt.compare(password, user.password))) {
    res.json({ msg: "Login success", user });
  } else {
    res.status(400).json({ error: "Invalid credentials" });
  }
});

module.exports = router;
