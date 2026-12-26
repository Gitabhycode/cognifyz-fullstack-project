const express = require("express");
const path = require("path");


const app = express();
const PORT = process.env.PORT || 9001;



// Temporary server-side storage
const submissions = [];

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// EJS configuration
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "public", "views"));


// Display contact form
app.get("/", (req, res) => {
    res.render("index");
});



// Handle form submission
app.post("/submit", (req, res) => {
    const { name, email, phone, role, subject, message } = req.body;
    const submissionRole = role || subject;

    // Server-side validation
    if (!name || !email || !phone || !submissionRole || !message) {
        return res.status(400).send("All fields are required.");
    }

    if (name.trim().length < 3) {
        return res.status(400).send("Name must contain at least 3 characters.");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        return res.status(400).send("Invalid email address.");
    }

    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(phone)) {
        return res.status(400).send("Invalid phone number.");
    }

    if (submissionRole.trim().length < 3) {
        return res.status(400).send("Role must contain at least 3 characters.");
    }

    if (message.trim().length < 10) {
        return res.status(400).send("Message must contain at least 10 characters.");
    }

    // Store valid submission temporarily
    const submission = {
        id: submissions.length + 1,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        role: submissionRole.trim(),
        message: message.trim(),
        submittedAt: new Date()
    };

    submissions.push(submission);

    console.log("New Contact Submission:", submission);

    res.render("success", { name: submission.name });
});

// Start server
app.listen(PORT, () => {
    console.log(`Task 2 server running at http://localhost:${PORT}`);
});