// const express = require("express");
// const jwt = require("jsonwebtoken");
// const users = require("../data/users");
// const { secret, expiresIn } = require("../config/jwt");

// const router = express.Router();

// ⚠ Vulnérable : endpoint qui révèle si un utilisateur existe (user enumeration)
// router.post("/check-user", (req, res) => {
//   const { username } = req.body;

//   const user = users.find(u => u.username === username);
//   if (user) {
//     return res.json({ exists: true, hint: "User found" });
//   }
//   return res.json({ exists: false, hint: "No such user" });
// });

// ⚠ Vulnérable : login sans rate limiting, messages différents, JWT faible
// router.post("/login", (req, res) => {
//   const { username, password } = req.body;

//   const user = users.find(
//     u => u.username === username && u.password === password
//   );

//   if (!user) {
//     // ⚠ Message différent si user existe ou pas → user enumeration
//     const exists = users.some(u => u.username === username);
//     return res.status(401).json({
//       message: exists ? "Wrong password" : "User does not exist"
//     });
//   }

//   const token = jwt.sign(
//     {
//       id: user.id,
//       username: user.username,
//       role: user.role,
//       email: user.email
//     },
//     secret,
//     { expiresIn }
//   );

  // ⚠ Token renvoyé en clair dans le body, pas de refresh token, pas de HttpOnly cookie
//   return res.json({
//     message: "Login successful",
//     token,
//     user: {
//       id: user.id,
//       username: user.username,
//       role: user.role
//     }
//   });
// });

// ⚠ Vulnérable : route qui renvoie les infos du token sans vérification supplémentaire
// router.get("/me", (req, res) => {
//   const authHeader = req.headers["authorization"];
//   if (!authHeader) {
//     return res.status(401).json({ message: "Missing Authorization header" });
//   }

//   const token = authHeader.replace("Bearer ", "");

//   try {
//     const decoded = jwt.verify(token, secret, { ignoreExpiration: true }); // ⚠
//     return res.json({ user: decoded });
//   } catch (err) {
//     return res.status(401).json({ message: "Invalid token", error: err.message });
//   }
// });

// module.exports = router;

// routes/auth.js

const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const jwtConfig = require("../config/jwt");

const router = express.Router();

// Exemple d'utilisateurs (à remplacer par une vraie DB)
const users = [
  {
    id: 1,
    username: "admin",
    passwordHash: bcrypt.hashSync("admin123", 10), // Hash sécurisé
    role: "admin",
    email: "admin@vulnlab.local"
  }
];

// ❌ SUPPRIMÉ : /check-user (user enumeration)

// 🔐 LOGIN SÉCURISÉ
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  // Vérification des champs
  if (!username || !password) {
    return res.status(400).json({ message: "Missing username or password" });
  }

  // Recherche de l'utilisateur
  const user = users.find(u => u.username === username);

  // Message générique (anti user enumeration)
  const invalidMsg = { message: "Invalid username or password" };

  if (!user) {
    return res.status(401).json(invalidMsg);
  }

  // Vérification du mot de passe
  const isValidPassword = await bcrypt.compare(password, user.passwordHash);
  if (!isValidPassword) {
    return res.status(401).json(invalidMsg);
  }

  // Génération du token sécurisé
  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role
    },
    jwtConfig.secret,
    { expiresIn: jwtConfig.expiresIn } // 15 minutes
  );

  return res.status(200).json({
    message: "Login successful",
    token
  });
});

// 🔐 ROUTE /me SÉCURISÉE
router.get("/me", (req, res) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Missing or invalid Authorization header" });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Vérification stricte du token (expiration incluse)
    const decoded = jwt.verify(token, jwtConfig.secret);

    // Payload minimal
    return res.json({
      user: {
        id: decoded.id,
        username: decoded.username,
        role: decoded.role
      }
    });
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
});

module.exports = router;

// Résumé des remédiations appliquées
// ✔ 1. Suppression de /check-user
// → Évite l’énumération d’utilisateurs.

// ✔ 2. Hash des mots de passe (bcrypt)
// → Plus de mots de passe en clair.

// ✔ 3. Messages d’erreur génériques
// → Impossible de deviner si l’utilisateur existe.

// ✔ 4. Secret JWT sécurisé via .env
// → Plus de secret faible dans le code.

// ✔ 5. Expiration courte (15 minutes)
// → Réduit l’impact en cas de vol de token.

// ✔ 6. Payload minimal
// → Pas d’email, pas d’informations sensibles.

// ✔ 7. Vérification stricte du token dans /me
// → Plus de ignoreExpiration.

// ✔ 8. Code propre, maintenable, professionnel
// → Conforme aux bonnes pratiques OWASP.