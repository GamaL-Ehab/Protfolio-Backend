const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const aboutMeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  desc: {
    type: String,
    required: true,
  },
  mainSkills: {
    type: Array,
    required: true,
  },
});

const ABOUTME = mongoose.model("about", aboutMeSchema);

//Get About
router.get("/", async (req, res) => {
  const about = await ABOUTME.findOne();
  res.json(about);
});

//Add About
router.post("/", async (req, res) => {
  const { title, header, desc, mainSkills } = req.body;

  if ((await ABOUTME.countDocuments()) > 0) {
    return res.json({ message: "You can't add more than one about page!" });
  } else {
    const aboutMe = await ABOUTME.create({
      title,
      header,
      desc,
      mainSkills,
    });

    res.json(aboutMe);
  }
});

router.put("/", async (req, res) => {
  const aboutMe = await ABOUTME.findOneAndUpdate({}, req.body);
  res.json(aboutMe);
});

router.delete("/", async (req, res) => {
  const aboutMe = await ABOUTME.findOneAndDelete();
  res.json(aboutMe);
});

module.exports = router;
