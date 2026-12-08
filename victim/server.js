const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;
const MODE = process.env.CORS_MODE || "vulnerable";

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/profile", (req, res) => {
  const origin = req.get("Origin");

  console.log("\n----- VICTIM API REQUEST -----");
  console.log("Origin:", origin || "(absent)");
  console.log("CORS mode:", MODE);

  // Démonstration volontairement vulnérable :
  // l'API fait confiance à l'origine opaque sérialisée en "null".
  if (MODE === "vulnerable" && origin === "null") {
    res.setHeader("Access-Control-Allow-Origin", "null");
    res.setHeader("Access-Control-Allow-Credentials", "true");
  }

  // Mode corrigé : aucune confiance accordée à l'origine "null".
  // On autoriserait ici uniquement une origine applicative explicitement choisie.
  if (MODE === "fixed" && origin === "http://localhost:3000") {
    res.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
    res.setHeader("Access-Control-Allow-Credentials", "true");
  }

  res.setHeader("Vary", "Origin");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  // Jeu de données entièrement fictif, sans compte ni donnée réelle.
  res.json({
    classification: "DEMO ONLY",
    name: "Mohamed Wadi",
    username: "wadi",
    email: "wadi.demo@example.test",
    account: "DEMO-2026",
    balance: "25000 MAD",
    message: "Synthetic confidential demo data",
    serverMode: MODE,
    receivedOrigin: origin || null
  });
});

app.listen(PORT, "127.0.0.1", () => {
  console.log("----------------------------------------");
  console.log("VICTIM API");
  console.log(`URL: http://localhost:${PORT}`);
  console.log(`CORS_MODE=${MODE}`);
  console.log("----------------------------------------");
});
