import express from "express";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const app = express();


app.use(morgan("dev"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


app.get("/", (req, res) => {
  res.send("Welcome to Student Server");
});


app.get("/about", (req, res) => {
  res.send("Name: Shreyas Mahajan Roll No: 10615 Course: Computer Engineering");
});


app.get("/contact", (req, res) => {
  res.send("Email: shreyasmahajan0306@.com");
});


let registeredStudents = [];
let submittedForms = [];

let student = {}

app.post("/register", (req, res) => {
  student = req.body
  registeredStudents.push(student);
  res.status(201).send("Registered");
})


app.put("/update", (req, res) => {
  student = { ...student, ...req.body };
  res.status(200).send("Updated");
});


app.post("/submit", (req, res) => {
  const name = req.body.name || req.body["Student Name"];
  const branch = req.body.branch || req.body["Branch"];
  const year = req.body.year || req.body["Year"];
  submittedForms.push({ name, branch, year });
  res.send(`Student Name: ${name} Branch: ${branch} Year: ${year}`);
});


app.get("/registered", (req, res) => {
  res.json(registeredStudents);
});

app.get("/submitted", (req, res) => {
  res.json(submittedForms);
});


app.use(express.static("public"));

app.get("/profile", (req, res) => {
  res.render("profile", {
    name: "Shreyas Mahajan",
    branch: "Computer Engineering",
    year: "SE"
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});