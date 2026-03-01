const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const upload = require("../upload");
const fs = require("fs");

const featuredProjectsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  desc: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  mainSkills: {
    type: Array,
    required: true,
  },
});

const FPROJECTS = mongoose.model("featuredProjects", featuredProjectsSchema);

router.get("/", async (req, res) => {
  const fProjects = await FPROJECTS.find();
  res.json(fProjects);
});

router.post("/", upload.single("img"), async (req, res) => {
  const { title, desc, mainSkills } = req.body;
  const image = req.file.filename;

  if ((await FPROJECTS.countDocuments()) == 3) {
    return res.json({
      message: "You can't add more than 3 featured projects!",
    });
  }
  const fProjects = await FPROJECTS.create({
    title,
    desc,
    image,
    mainSkills,
  });

  res.json(fProjects);
});

router.put("/:id", upload.single("img"), async (req, res) => {
  const id = req.params.id;
  const { title, desc, mainSkills } = req.body;

  const existingProject = await FPROJECTS.findById(id);
  if (!existingProject)
    return res.status(404).json({ message: "Project not found" });

  let imageName = existingProject.image;

  if (req.file) {
    imageName = req.file.filename;

    fs.unlink(`uploads/${existingProject.image}`, (err) => {
      if (err) console.log("Old file delete error:", err);
    });
  }

  const updatedProject = await FPROJECTS.findByIdAndUpdate(
    id,
    { title, desc, mainSkills, image: imageName },
    { new: true },
  );

  res.json(updatedProject);
});

router.delete("/:id", async (req, res) => {
  const id = req.params.id;
  const project = await FPROJECTS.findByIdAndDelete(id);
  fs.unlink(`uploads/${project.image}`, (err) => {
    if (err) console.log(err);
  });
  res.json(project);
});

module.exports = router;
