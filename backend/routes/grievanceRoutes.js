const express = require("express");
const router = express.Router();

const Grievance = require("../models/Grievance");
const auth = require("../middleware/authMiddleware");


// Submit grievance
router.post("/grievances", auth, async (req, res) => {
  try {
    const grievance = new Grievance({
      studentId: req.user.id,
      title: req.body.title,
      description: req.body.description,
      category: req.body.category
    });

    await grievance.save();
    res.status(201).json(grievance);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// View all grievances
router.get("/grievances", auth, async (req, res) => {
  const data = await Grievance.find();
  res.json(data);
});


// View by ID
router.get("/grievances/:id", auth, async (req, res) => {
  const data = await Grievance.findById(req.params.id);
  res.json(data);
});


// Update grievance
router.put("/grievances/:id", auth, async (req, res) => {
  const updated = await Grievance.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(updated);
});


// Delete grievance
router.delete("/grievances/:id", auth, async (req, res) => {
  await Grievance.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted Successfully" });
});


// Search by title
router.get("/grievances/search/:title", auth, async (req, res) => {
  const data = await Grievance.find({
    title: { $regex: req.params.title, $options: "i" }
  });

  res.json(data);
});

module.exports = router;