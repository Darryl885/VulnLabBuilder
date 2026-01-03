VulnLabBuilder — API Broken Auth & Web Security Lab
Un laboratoire de cybersécurité vulnérable par design, conçu pour apprendre, pratiquer et démontrer :

les attaques sur API REST,

les failles d’authentification,

les mauvaises configurations JWT,

les erreurs Express,

les CORS permissifs,

les routes admin mal protégées,

les fuites d’informations backend,

et l’automatisation de reconnaissance avec AutoReconSuite.

Ce lab est idéal pour :

les pentesters juniors,

les étudiants en cybersécurité,

les développeurs backend/frontend,



 Objectifs pédagogiques
Ce VulnLab permet de pratiquer :

 1. Broken Authentication
Mots de passe en clair

User enumeration

Absence de rate limiting

Messages d’erreur différents

JWT faible et devinable

Vérification laxiste du token

 2. Broken Access Control
Endpoint admin accessible via simple modification du JWT

Aucun contrôle serveur réel

Rôle stocké dans le payload du token
 3. CORS Misconfiguration
Access-Control-Allow-Origin: *

Autorisation de tous les headers

Autorisation de toutes les méthodes

 4. Information Disclosure
Stack traces Express

Messages d’erreur détaillés

Fuite du payload JWT

Logs trop verbeux

 5. API Reconnaissance
Détection automatique des endpoints

Fuzzing API

Analyse des headers

Détection JSON

Détection d’erreurs Express