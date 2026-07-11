const mongoose = require("mongoose");

const surveySchema = new mongoose.Schema(
  {
    firstname: { type: String, required: true, trim: true },
    lastname: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    password: { type: String, required: true },
    gender: { type: String, enum: ["Male", "Female", ""], default: "" },
    division: { type: String, required: true },
    concern: { type: String, required: true },
    action: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Survey", surveySchema);
