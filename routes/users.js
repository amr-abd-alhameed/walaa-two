const express = require("express");
const User = require("../models/UserSchema");

const router = express.Router();

router.post("/register", async (req, res) => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    return res.status(400).json({ message: "email and password are required" });
  }

  let user = await User.findOne({ email });
  if (user) {
    return res.status(400).json({ message: "the user is already exists" });
  }
  const newUser = new User({
    email,
    name,
    password,
  });

  await newUser.save();
});

module.exports = router;
