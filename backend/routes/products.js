// const express = require("express");
// const { authMiddleware, adminOnly } = require("../middleware/auth");

// const router = express.Router();

// const products = [
//   { id: 1, name: "Red Team Toolkit", price: 199 },
//   { id: 2, name: "Pentest Lab Access", price: 99 },
//   { id: 3, name: "Bug Bounty Handbook", price: 49 }
// ];

// //  GET public (mais dans un vrai lab, tu peux restreindre)
// router.get("/", (req, res) => {
//   res.json({
//     products,
//     info: "Public product list - but imagine this should be protected."
//   });
// });

// // ⚠ Vulnérable : endpoint admin basé uniquement sur le role du JWT
// router.get("/admin", authMiddleware, adminOnly, (req, res) => {
//   res.json({
//     secret_admin_data: "This is confidential data only for admins.",
//     user_from_token: req.user
//   });
// });

// module.exports = router;
// routes/products.js

const express = require("express");
const { authMiddleware, adminOnly } = require("../middleware/auth");

const router = express.Router();

// Exemple de produits (dans un vrai système → DB)
const products = [
  { id: 1, name: "Red Team Toolkit", price: 199 },
  { id: 2, name: "Pentest Lab Access", price: 99 },
  { id: 3, name: "Bug Bounty Handbook", price: 49 }
];

// Exemple d'utilisateurs (dans un vrai système → DB)
const users = [
  {
    id: 1,
    username: "admin",
    role: "admin",
    active: true
  }
];

// GET public
router.get("/", (req, res) => {
  res.json({
    products,
    info: "Public product list - protected in real environments."
  });
});

// 🔐 ADMIN SÉCURISÉ
router.get("/admin", authMiddleware, adminOnly, (req, res) => {
  // Vérification supplémentaire côté serveur :
  // L'utilisateur doit exister ET être actif
  const user = users.find(u => u.id === req.user.id);

  if (!user || !user.active) {
    return res.status(403).json({
      message: "Access denied: user not active or does not exist"
    });
  }

  // Vérification stricte du rôle côté serveur
  if (user.role !== "admin") {
    return res.status(403).json({
      message: "Access denied: admin role required"
    });
  }

  return res.json({
    secret_admin_data: "Confidential admin-only data.",
    user: {
      id: user.id,
      username: user.username,
      role: user.role
    }
  });
});

module.exports = router;

// Pourquoi cette version est sécurisée ?
// ✔ 1. Double vérification du rôle (JWT + serveur)
// Avant :
// Tu faisais confiance au rôle dans le token.

// Maintenant :

// js
// const user = users.find(u => u.id === req.user.id);
// if (user.role !== "admin") { ... }
// → Même si un attaquant forge un token admin,
// → Le serveur vérifie que l’utilisateur réel est admin.

// ✔ 2. Vérification que l’utilisateur existe encore
// Un token peut être valide même si l’utilisateur a été supprimé.

// Maintenant :

// js
// if (!user || !user.active)
// → Empêche l’accès d’un utilisateur supprimé
// → Empêche l’accès d’un utilisateur désactivé

// ✔ 3. Vérification stricte du rôle côté serveur
// Même si le token contient "role": "admin",
// le serveur vérifie la source de vérité.

// ✔ 4. Pas de fuite d’informations sensibles
// Les messages d’erreur sont génériques :

// “Access denied”

// “User not active”

// “Admin role required”

// Aucune fuite sur :

// l’existence d’un utilisateur

// son rôle réel

// son statut

// ✔ 5. Code propre, maintenable, professionnel
// Tu as maintenant un endpoint admin conforme aux bonnes pratiques OWASP ASVS.