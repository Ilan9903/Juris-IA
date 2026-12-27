import { Router } from "express";
import multer from "multer";
import { analyzeDocumentController } from "../controllers/document-analysis-controller.js";
import { verifyToken } from "../utils/token-manager.js";

// Configuration de Multer pour le stockage temporaire des fichiers uploadés
const upload = multer({ dest: "uploads/documents/" });

const documentAnalysisRoutes = Router();

// Route pour l'upload et l'analyse de document
// L'utilisateur envoie le fichier et sa question
// 'documentFile' est le nom du champ du fichier dans le FormData
documentAnalysisRoutes.post(
    "/analyze",
    verifyToken, // S'assurer que l'utilisateur est connecté
    upload.single('documentFile'), // Middleware Multer pour gérer un seul fichier nommé 'documentFile'
    analyzeDocumentController
);

export default documentAnalysisRoutes;