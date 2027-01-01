
const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 10000;

// Serve CSS, JavaScript and image assets
app.use(express.static(__dirname));

// Homepage
app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "index.html"));

});

// Start server
app.listen(PORT, "0.0.0.0", () => {

    console.log(`Nexus running on port ${PORT}`);

});
