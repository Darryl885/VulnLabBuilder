const jwt = require("jsonwebtoken");
const { secret } = require("../config/jwt");

// ⚠ Vulnérable : aucune vérif de l'expiration, aucun contrôle sur l'origine du token
// function authMiddleware(req, res, next) {
//   const authHeader = req.headers["authorization"];

//   if (!authHeader) {
//     return res.status(401).json({ message: "Missing Authorization header" });
//   }

//   const token = authHeader.replace("Bearer ", "");

//   try {
//     const decoded = jwt.verify(token, secret, { ignoreExpiration: true }); // ⚠ ignoreExpiration

//     req.user = decoded; // ⚠ On fait confiance au payload entier
//     next();
//   } catch (err) {
//     return res.status(401).json({ message: "Invalid token", error: err.message });
//   }
// }

// ⚠ Vulnérable : contrôle admin naïf basé uniquement sur le role du token
// function adminOnly(req, res, next) {
//   if (!req.user || req.user.role !== "admin") {
//     return res.status(403).json({ message: "Admins only" });
//   }
//   next();
// }

// Middleware d'authentification sécurisé 
function authMiddleware(req, res, next) {
     const authHeader = req.headers["authorization"];
     
    // Vérification du header Authorization 
    if (!authHeader || !authHeader.startsWith("Bearer ")) { return res.status(401).json({ message: "Missing or invalid Authorization header" }); 
} 
const token = authHeader.split(" ")[1]; 

try { // Vérification stricte du token (expiration incluse) 
const decoded = jwt.verify(token, jwtConfig.secret);

// Validation minimale du payload 
if (!decoded.id || !decoded.username || !decoded.role) { 
    return res.status(401).json({ message: "Invalid token payload" });
 } 
 
 // On attache uniquement les infos nécessaires 
 req.user = { 
    id: decoded.id, 
    username: decoded.username, 
    role: decoded.role }; 
    
    next(); 
} 
catch (err) { 
    return res.status(401).json({ message: "Invalid or expired token" }); 

} } 

// Middleware admin sécurisé 
function adminOnly(req, res, next) { 
    if (!req.user) { 
        return res.status(401).json({ message: "Authentication required" }); 
    } 
    
// Vérification stricte du rôle 
if (req.user.role !== "admin") { 
    return res.status(403).json({ message: "Admins only" });
 } 
 next(); 
}



module.exports = { authMiddleware, adminOnly };
