const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Patient = require("../models/Patient");

const router = express.Router();

router.post("/register", async (req, res) => {
  const hashed = await bcrypt.hash(req.body.password, 10);
  const user = await Patient.create({ ...req.body, password: hashed });
  res.json(user);
});

router.post("/login", async (req, res) => {
  const user = await Patient.findOne({ email: req.body.email });
  if (!user) return res.status(400).json("Invalid credentials");

  const match = await bcrypt.compare(req.body.password, user.password);
  if (!match) return res.status(400).json("Invalid credentials");

  const token = jwt.sign({ id: user._id }, "SECRET_KEY");
  res.json({ token, user });
});

module.exports = router;
