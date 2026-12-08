const express = require("express");
const path = require("path");

const app = express();
const PORT = 4000;

app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, "127.0.0.1", () => {
  console.log("----------------------------------------");
  console.log("ATTACKER DEMO");
  console.log(`URL: http://localhost:${PORT}`);
  console.log("----------------------------------------");
});
