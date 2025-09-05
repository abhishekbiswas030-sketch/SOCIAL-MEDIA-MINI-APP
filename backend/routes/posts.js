const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

router.post("/add", async (req, res) => {
  const { text, user } = req.body;
  const newPost = new Post({ text, user });
  await newPost.save();
  res.json({ msg: "Post created!" });
});

router.get("/", async (req, res) => {
  const posts = await Post.find().sort({ date: -1 });
  res.json(posts);
});

module.exports = router;
