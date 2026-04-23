const mongoose = require("mongoose");

const grievanceSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student"
  },

  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  category: {
    type: String,
    enum: ["Academic", "Hostel", "Transport", "Other"],
    required: true
  },

  status: {
    type: String,
    enum: ["Pending", "Resolved"],
    default: "Pending"
  },

  date: {
    type: Date,
    default: Date.now
  }

}, { timestamps: true });

module.exports = mongoose.model("Grievance", grievanceSchema);