// Required imports
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Initialize Express
const app = express();

// Define port
const PORT = Number(process.env.PORT) || 9000;
const publicDirectory = path.join(__dirname, "Task-1 HTML", "FORM", "public");

app.set("view engine", "ejs");
app.set("views", path.join(publicDirectory, "views"));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(publicDirectory));


// Home route
app.get("/", (req, res) => {
    res.render("index");
});

// Form submission route
app.post("/submit", (req, res) => {
    const { name, email, message } = req.body;

    if (![name, email, message].every((value) => typeof value === "string" && value.trim())) {
        return res.status(400).send("All fields are required.");
    }

    // Render dynamic success page
    res.render("success", {
        name: name.trim(),
        email: email.trim(),
        message: message.trim()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});