const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

const skillsSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    icon: {
      type: String,
    },
  },
  { timestamps: true },
);

const SKILLS = mongoose.model("skills", skillsSchema);

router.get("/", async (req, res) => {
  const skills = await SKILLS.find();
  res.status(200).json(skills);
});

router.post("/", async (req, res) => {
  const skill = req.body;
  await SKILLS.create(skill);
  res.status(200).json(skill);
});

router.put("/:id", async (req, res) => {
  const id = req.params.id;
  const skill = await SKILLS.findByIdAndUpdate(id, req.body);
  res.status(200).json(skill);
});

router.delete("/:id", async (req, res) => {
  const id = req.params.id;
  const skill = await SKILLS.findByIdAndDelete(id, req.body);
  res.status(200).json(skill);
});

module.exports = router;
