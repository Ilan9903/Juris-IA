import dotenv from "dotenv";
dotenv.config();

// Importer les modèles enregistre leurs schémas avant toute opération sur la base
import "./models/LegalArticle.js";
import "./models/Permission.js";
import "./models/PromptTemplate.js";
import "./models/User.js";

import app from "./app.js"; // Importe l'application Express configurée
import { connectToDatabase } from "./db/connection.js";

// Connections and listeners
const PORT = process.env.PORT || 5000;

// Connecte à la base de données puis démarre le serveur
connectToDatabase()
  .then(() => {
    app.listen(PORT, () =>
      console.log(`Server Open & Connected To Database 🤟 on port ${PORT}`)
    );
  })
  .catch((err) => {
    console.error("Erreur de connexion à la base de données ou de démarrage du serveur:", err);
    process.exit(1); // Arrête l'application en cas d'échec de la connexion
  });