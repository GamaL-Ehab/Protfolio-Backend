const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const contactSchema = new mongoose.Schema({
  header: {
    type: String,
    required: true,
  },
  desc: {
    type: String,
    required: true,
  },
  inputs: {
    type: Array,
    required: true,
  },
  socialMedia: {
    type: Array,
    required: true,
  },
});

const CONTACT = mongoose.model("contact", contactSchema);

router.get("/", async (req, res) => {
  const contact = await CONTACT.findOne();
  res.json(contact);
});

router.post("/", async (req, res) => {
  const { header, desc, inputs, socialMedia } = req.body;

  if ((await CONTACT.countDocuments()) > 0) {
    return res.json({ message: "You can't add more than one contact page!" });
  }
  const contact = await CONTACT.create({
    header,
    desc,
    inputs,
    socialMedia,
  });

  res.json(contact);
});

router.put("/", async (req, res) => {
  const id = req.params.id;
  const contact = await CONTACT.findOneAndUpdate({}, req.body);
  res.json(contact);
});

router.delete("/", async (req, res) => {
  const id = req.params.id;
  const contact = await CONTACT.findOneAndDelete();
  res.json(contact);
});

module.exports = router;
