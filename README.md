# Gemini Media Assistant

Assistant IA multimodal avec Gemini capable de répondre à des questions, traiter des photos et vidéos avec une interface épurée style Gemini.

## Fonctionnalités

- 💬 Réponse à des questions via Gemini API
- 🖼️ Traitement et analyse de photos
- 🎥 Traitement et analyse de vidéos
- 📁 Upload facile de fichiers
- 🎨 Interface minimaliste style Gemini
- 💾 Historique des conversations

## Stack Technique

### Frontend
- React 18+
- TypeScript
- Tailwind CSS
- Axios pour les requêtes API

### Backend
- Node.js + Express
- Google Gemini API
- Multer pour l'upload
- Cors pour la sécurité

## Installation & Lancement

### Backend

```bash
cd backend
npm install
npm run dev
```

Le serveur démarre sur `http://localhost:5000`

### Frontend

```bash
cd frontend
npm install
npm start
```

L'app s'ouvre sur `http://localhost:3000`

## Configuration

La clé API Gemini est déjà configurée dans `backend/.env`

## Utilisation

1. **Questions texte** : Tapez votre question et envoyez
2. **Avec médias** : Cliquez sur "+" pour ajouter photo/vidéo, puis posez votre question
3. **Historique** : Consultez vos conversations

## Licence

MIT
