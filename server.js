const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const multer = require("multer"); // <-- add multer

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Multer setup for video uploads
const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, "uploads/"); // make sure 'uploads/' folder exists
  },
  filename: function(req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});
const upload = multer({ storage });

// Signup route
app.post("/signup", (req, res) => {
  console.log("Signup Data:", req.body);
  res.json({ message: "Signup successful" });
});

// Login route
app.post("/login", (req, res) => {
  console.log("Login Data:", req.body);
  res.json({ message: "Login successful", user: { email: req.body.email } });
});

// Courses route
app.get("/courses", (req, res) => {
  res.json({ courses: ["Python", "Java", "C++"] });
});

// Single course route
app.get("/course/:courseName", (req, res) => {
  const { courseName } = req.params;
  const courseDetails = {
    Python: "Python is versatile and beginner-friendly.",
    Java: "Java is widely used for enterprise applications.",
    "C++": "C++ is powerful for system programming.",
  };
  res.json({ course: courseDetails[courseName] || "Course not found" });
});

// Video upload route
app.post("/upload-video", upload.single("video"), (req, res) => {
  console.log(req.file);
  res.json({ message: "Video uploaded successfully!" });
});

// Quiz submission route
app.post("/submit-quiz", (req, res) => {
  console.log(req.body);
  res.json({ message: "Quiz submitted!" });
});

// Start server
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
