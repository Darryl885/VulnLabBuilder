// // ⚠ Vulnérable : mots de passe en clair, aucun hash, user enumeration possible

// const users = [
//   {
//     id: 1,
//     username: "admin",
//     password: "admin123",   // en clair
//     role: "admin",
//     email: "admin@vulnlab.local"
//   },
//   {
//     id: 2,
//     username: "user",
//     password: "user123",
//     role: "user",
//     email: "user@vulnlab.local"
//   }
// ];

// module.exports = users;

// data/users.js

const bcrypt = require("bcrypt");

// ⚠ À ne faire qu'au SEEDING, pas à chaque démarrage en prod.
// Ici c'est acceptable pour un lab/demo.
const users = [
  {
    id: 1,
    username: "admin",
    // Mot de passe: admin123
    passwordHash: bcrypt.hashSync("admin123", 10),
    role: "admin",
    email: "admin@vulnlab.local",
    active: true
  },
  {
    id: 2,
    username: "user",
    // Mot de passe: user123
    passwordHash: bcrypt.hashSync("user123", 10),
    role: "user",
    email: "user@vulnlab.local",
    active: true
  }
];

module.exports = users;
