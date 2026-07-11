const express = require("express");
const Contact = require("../models/Contact");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields.",
      });
    }

    const contact = await Contact.create({ name, email, message });

    return res.status(201).json({
      success: true,
      message: "Message sent successfully.",
      id: contact._id,
    });
  } catch (error) {
    console.error("Contact save error:", error);
    return res.status(500).json({
      success: false,
      message: "Could not send message. Please try again later.",
    });
  }
});

module.exports = router;
