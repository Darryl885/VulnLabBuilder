// const express = require("express");
// const cors = require("cors");
// const bodyParser = require("body-parser");

// const authRoutes = require("./routes/auth");
// const productsRoutes = require("./routes/products");

// const app = express();
// const PORT = 3000;

// // ⚠ Vulnérable : CORS permissif
// app.use(cors({
//   origin: "*", // ⚠ n'importe quel site peut appeler l'API
//   methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//   allowedHeaders: ["Content-Type", "Authorization"]
// }));

// app.use(bodyParser.json());

// // Simple log middleware
// app.use((req, res, next) => {
//   console.log(`${req.method} ${req.path}`);
//   next();
// });

// // Routes
// app.use("/api", authRoutes);
// app.use("/api/products", productsRoutes);

// // ⚠ Route de test pour provoquer une erreur Express
// app.get("/api/error", (req, res) => {
//   throw new Error("Test Express error leak");
// });

// // ⚠ Middleware d'erreur basique qui leak le message
// app.use((err, req, res, next) => {
//   console.error("Internal error:", err);
//   res.status(500).json({
//     message: "Internal server error",
//     error: err.message, // ⚠ leak d'erreur
//     stack: err.stack    // ⚠ tu peux laisser ça dans le lab
//   });
// });

// app.listen(PORT, () => {
//   console.log(`VulnLabBuilder backend running on http://192.168.129.2:${PORT}`);
// });

// server.js

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
// require("dotenv").config();

const bodyParser = require("body-parser");

const authRoutes = require("./routes/auth");
const productsRoutes = require("./routes/products");

const app = express();
const PORT = 3000;

//  CORS sécurisé : liste blanche
app.use(cors({
  origin: ["http://localhost:3000", "http://192.168.129.2"], // à adapter
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: false
}));

//  Helmet : headers de sécurité
app.use(helmet());

//  Rate limiting : protège contre brute-force & DoS
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,                 // 200 requêtes par IP
  message: { message: "Too many requests, try again later." }
});
app.use(limiter);
app.disable("x-powered-by");

//  Body parser sécurisé
app.use(bodyParser.json({ limit: "200kb" }));

//  Log minimal (pas de fuite d'infos)
app.use((req, res, next) => {
 console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Routes
app.use("/api", authRoutes);
app.use("/api/products", productsRoutes);

//  SUPPRIMÉ : route volontairement vulnérable /api/error

//  Error handler sécurisé
app.use((err, req, res, next) => {
  console.error("Internal error:", err);

  // Réponse générique (pas de fuite d'infos)
  res.status(500).json({
    message: "Internal server error"
    //  pas de err.message
    //  pas de err.stack
  });
});

app.listen(PORT, () => {
  console.log(`Secure backend running on http://192.168.129.2:${PORT}`);
});

// Pourquoi cette version est sécurisée ?
// ✔ 1. CORS sécurisé (plus de *)
// Avant :

// js
// origin: "*"
// → N’importe quel site pouvait appeler ton API.

// Maintenant :

// js
// origin: ["http://localhost:3000", "http://192.168.129.2"]
// → Liste blanche stricte.

// ✔ 2. Helmet activé
// Helmet ajoute automatiquement :

// X-Frame-Options: DENY

// X-Content-Type-Options: nosniff

// Content-Security-Policy minimal

// Referrer-Policy

// Cross-Origin-Resource-Policy

// C’est un must-have.

// ✔ 3. Rate limiting
// Protège contre :

// brute-force

// DoS

// enumeration d’API

// ✔ 4. Body parser limité
// Empêche :

// payloads trop gros

// attaques DoS via JSON massif

// ✔ 5. Logs propres
// Avant : tu loggais tout, y compris les erreurs internes.

// Maintenant :
// → logs propres
// → pas de fuite d’infos sensibles

// ✔ 6. Error handler sécurisé
// Avant :

// js
// error: err.message
// stack: err.stack
// → fuite d’informations internes.

// Maintenant :

// js
// message: "Internal server error"
// → conforme OWASP.

// ✔ 7. Suppression de /api/error
// Cette route était volontairement vulnérable.
// Dans un environnement sécurisé → elle doit disparaître.