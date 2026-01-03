// ⚠ Vulnérable : secret faible, hardcodé, pas d'expiration correcte
// module.exports = {
//   secret: "secret123", // Faible & devinable
//   expiresIn: "7d"      // Long, mais dans le lab on ne vérifie même pas l'expiration
// };

// config/jwt.js

// Chargement des variables d'environnement
require("dotenv").config();

// Vérification de la présence du secret
if (!process.env.JWT_SECRET) {
  throw new Error(" JWT_SECRET manquant dans les variables d'environnement");
}

module.exports = {
  // Secret long, aléatoire, non devinable
  secret: process.env.JWT_SECRET,

  // Expiration courte (bonne pratique)
  expiresIn: "15m"
};
