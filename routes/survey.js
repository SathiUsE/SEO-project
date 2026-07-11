const express = require("express");
const bcrypt = require("bcryptjs");
const Survey = require("../models/Survey");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {
      firstname,
      lastname,
      email,
      password,
      gender,
      division,
      concern,
      action,
    } = req.body;

    if (!firstname || !lastname || !email || !password || !division || !concern || !action) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const survey = await Survey.create({
      firstname,
      lastname,
      email,
      password: hashedPassword,
      gender: gender || "",
      division,
      concern,
      action,
    });

    return res.status(201).json({
      success: true,
      message: "Survey submitted successfully.",
      id: survey._id,
    });
  } catch (error) {
    console.error("Survey save error:", error);
    return res.status(500).json({
      success: false,
      message: "Could not save survey. Please try again later.",
    });
  }
});

module.exports = router;
