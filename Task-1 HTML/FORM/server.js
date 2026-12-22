// Required imports
const express = require("express");
const path = require("path");

// Initialize Express
const app = express();

// Define port
const PORT = 9000;


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


// Home route
app.get("/", (req, res) => {
    res.render("index");
});

// Form submission route
app.post("/submit", (req, res) => {
    const { name, email, message } = req.body;

       //  server-side validation
    if (!name || !email || !message) {
        return res.status(400).send("All fields are required.");
    }

    // Render dynamic success page
    res.render("success", {
        name,
        email,
        message
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});