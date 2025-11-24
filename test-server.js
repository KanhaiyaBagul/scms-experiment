// Minimal test server
require('dotenv').config();
const express = require("express");
const app = express();
const PORT = 3000;

app.get("/test", (req, res) => {
    res.send("Test works!");
});

app.listen(PORT, () => console.log(`Test server running at http://localhost:${PORT}/test`));
