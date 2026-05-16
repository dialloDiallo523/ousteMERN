 const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
require("dotenv").config();

const app = express();

// --- MIDDLEWARES ---
// Autorise la communication avec React (Port 3000)
app.use(cors());
// Permet à Express de lire le JSON envoyé par React
app.use(express.json());

// --- CONNEXION MONGODB ---
// Assure-toi que MONGO_URL est bien défini dans ton fichier .env
const mongoURI = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/core_nexus";

mongoose.connect(mongoURI)
  .then(() => console.log("✅ Connecté à MongoDB (CORE NEXUS)"))
  .catch((err) => console.error("❌ Erreur de connexion Mongo:", err));

// --- MODÈLES (SCHÉMAS) ---

// Modèle pour les clients de la gestion
const User = mongoose.model("User", new mongoose.Schema({
  nom: { type: String, required: true },
  prenom: { type: String, required: true }
}));

// Modèle pour les comptes administrateurs
const AuthUser = mongoose.model("AuthUser", new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
}));

// --- ROUTES D'AUTHENTIFICATION ---

// Inscription
app.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Vérification si l'utilisateur existe déjà
    const userExists = await AuthUser.findOne({ email });
    if (userExists) return res.status(400).json({ message: "Cet email est déjà utilisé" });

    // Hachage du mot de passe pour la sécurité
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new AuthUser({ email, password: hashedPassword });
    await newUser.save();
    
    res.status(201).json({ message: "Compte administrateur créé !" });
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de l'inscription" });
  }
});

// Connexion
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await AuthUser.findOne({ email });
    if (!user) return res.status(400).json({ message: "Utilisateur non trouvé" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Mot de passe incorrect" });

    res.status(200).json({ message: "Connexion réussie !" });
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// --- ROUTES DE GESTION CLIENTS ---

// Récupérer la liste
app.get("/user", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: "Erreur de récupération" });
  }
});

// Ajouter un client
app.post("/add", async (req, res) => {
  try {
    const { nom, prenom } = req.body;
    const newClient = new User({ nom, prenom });
    await newClient.save();
    res.status(201).json(newClient);
  } catch (err) {
    res.status(500).json({ message: "Erreur lors de l'ajout" });
  }
});

// Supprimer un client
app.delete("/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Client supprimé" });
  } catch (err) {
    res.status(500).json({ message: "Erreur de suppression" });
  }
});

// --- DÉMARRAGE ---
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Serveur CORE NEXUS lancé sur : http://localhost:${PORT}`);
});