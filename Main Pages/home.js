const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const upload = require("../upload");
const fs = require("fs");

const homePageSchema = new mongoose.Schema({
  header: {
    type: String,
    required: true,
  },
  desc: {
    type: String,
    required: true,
  },
  heroImageUrl: {
    type: String,
    required: true,
  },
  yearsOfExp: {
    type: Number,
    required: true,
  },
  projects: {
    type: Number,
    required: true,
  },
  clients: {
    type: Number,
  },
});

const HOMEPAGE = mongoose.model("home", homePageSchema);

//Get HomePage
router.get("/", async (req, res) => {
  const home = await HOMEPAGE.findOne();
  res.json(home);
});

//Add HomePage
router.post("/", upload.single("img"), async (req, res) => {
  if ((await HOMEPAGE.countDocuments()) > 0) {
    return res.json({ message: "You can't add more than one home page!" });
  }

  const { header, desc, yearsOfExp, projects, clients } = req.body;

  const heroImageUrl = req.file.filename;

  const homePage = await HOMEPAGE.create({
    header,
    heroImageUrl,
    desc,
    yearsOfExp,
    projects,
    clients,
  });

  res.json(homePage);
});

router.put("/", upload.single("img"), async (req, res) => {
  const updateData = { ...req.body };

  if (req.file) {
    updateData.heroImageUrl = req.file.filename;

    const oldDoc = await HOMEPAGE.findOne();
    if (oldDoc && oldDoc.heroImageUrl) {
      fs.unlink(`uploads/${oldDoc.heroImageUrl}`, (err) => {
        if (err) console.error("Old image not found, skipping unlink.");
      });
    }
  }

  const homePage = await HOMEPAGE.findOneAndUpdate({}, updateData, {
    new: true,
  });
  res.json(homePage);
});

router.delete("/", async (req, res) => {
  const homePage = await HOMEPAGE.findOneAndDelete();

  fs.unlink(`uploads/${homePage.heroImageUrl}`, (err) => {
    if (err) console.log(err);
  });

  res.json(homePage);
});

module.exports = router;
