import mongoose from "mongoose";

// Message de chat
export interface ChatMessage {
  role: "user" | "assistant" | "system"; // Les rôles spécifiques attendus par l'API OpenAI
  content: string;
}

const chatSchema = new mongoose.Schema({
  // Mongoose génère automatiquement un _id pour chaque élément dans un tableau de sous-documents.
  role: {
    type: String,
    // 'role' ne peut être que l'une de ces valeurs
    enum: ["user", "assistant", "system"],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
});

// Schéma pour une conversation
const conversationSchema = new mongoose.Schema({
  title: {
    type: String,
    default: "Nouvelle Discussion", // Titre par défaut
  },
  messages: {
    type: [chatSchema], // Chaque conversation a son propre tableau de messages
    default: [],
  },
}, { timestamps: true }); // Ajoute createdAt et updatedAt à chaque conversation


const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  conversations: {
    type: [conversationSchema],
    default: [],
  },
  profileImage: { type: String, default: "" },
  status: { type: String, default: "" },

  role: {
    type: String,
    enum: ["user", "redacteur", "admin"],
    default: "user",
  },
  permissions: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Permission',
  }],
}, { timestamps: true }); // Mongoose ajoute automatiquement createdAt et updatedAt

export default mongoose.model("User", userSchema);