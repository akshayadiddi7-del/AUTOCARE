
const express = require("express");
const cors = require("cors");
const db = require("./db");

const authRoutes = require("./routes/auth");

const app = express();

app.use(cors());
app.use(express.json());

// Connect Authentication APIs
app.use("/api/auth", authRoutes);

// Backend Home
app.get("/", (req, res) => {
    res.send("AUTOCARE Backend is Running!");
});

// Start Server
app.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});
