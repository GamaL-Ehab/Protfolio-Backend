const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const experienceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  desc: {
    type: String,
    required: true,
  },
  company: {
    type: String,
    required: true,
  },
  startDate: {
    type: String,
    required: true,
  },
  endDate: {
    type: String,
    required: true,
  },
  certificate: {
    type: String,
  },
});

const EXPERIENCES = mongoose.model("experiences", experienceSchema);

//Get HomePage
router.get("/", async (req, res) => {
  const experiences = await EXPERIENCES.find();
  res.json(experiences);
});

//Add HomePage
router.post("/", async (req, res) => {
  const { title, desc, company, startDate, endDate, certificate } = req.body;

  const experience = await EXPERIENCES.create({
    title,
    desc,
    company,
    startDate,
    endDate,
    certificate,
  });

  res.json(experience);
});

router.put("/:id", async (req, res) => {
  const id = req.params.id;
  const experience = await EXPERIENCES.findByIdAndUpdate(id, req.body);
  res.json(experience);
});

router.delete("/:id", async (req, res) => {
  const id = req.params.id;
  const experience = await EXPERIENCES.findByIdAndDelete(id);
  res.json(experience);
});

module.exports = router;
