const express = require("express");
const router = express.Router();
const Repair = require("../models/repair");

// Get all repair tickets
router.get("/", async (req, res) => {
  try {
    const repairs = await Repair.find()
      .populate("customer")
      .sort({ createdAt: -1 });

    res.status(200).json(repairs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a repair ticket
router.post("/", async (req, res) => {
  try {
    const repair = await Repair.create(req.body);

    res.status(201).json(repair);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update a repair ticket
router.put("/:id", async (req, res) => {
  try {
    const repair = await Repair.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!repair) {
      return res.status(404).json({ message: "Repair ticket not found" });
    }

    res.status(200).json(repair);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a repair ticket
router.delete("/:id", async (req, res) => {
  try {
    const repair = await Repair.findByIdAndDelete(req.params.id);

    if (!repair) {
      return res.status(404).json({ message: "Repair ticket not found" });
    }

    res.status(200).json({ message: "Repair ticket deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;