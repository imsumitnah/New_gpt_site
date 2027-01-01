
const express = require("express");
const path = require("path");

const app = express();

// Render provides the PORT environment variable
const PORT = process.env.PORT || 10000;

// Serve static files
app.use(express.static(__dirname));

// Home route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
