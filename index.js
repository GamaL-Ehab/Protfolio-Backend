const experss = require("express");
const cors = require("cors");
const app = experss();
const PORT = 3000;

const mongoose = require("mongoose");
mongoose
  .connect("mongodb://localhost:27017/myPortfolio")
  .then((_) => console.log("Database connected"));

app.use(cors());
app.use(experss.json());
app.use("/uploads", experss.static("./uploads"));

const homePage = require("./Main Pages/home");
const aboutMe = require("./Main Pages/about");
const fProjects = require("./Main Pages/featuredProjects");
const experiences = require("./Main Pages/experience");
const contact = require("./Main Pages/contact");
const skills = require("./Main Pages/skills");

app.use("/home", homePage);
app.use("/about", aboutMe);
app.use("/featuredProjects", fProjects);
app.use("/experiences", experiences);
app.use("/contact", contact);
app.use("/skills", skills);

app.listen(PORT, () => {
  console.log(`Server is running at PORT : ${PORT}`);
});
