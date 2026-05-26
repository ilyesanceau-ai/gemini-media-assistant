const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const path = require('path');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Fonction pour convertir fichier en base64
const fileToBase64 = (filePath) => {
  return fs.readFileSync(filePath).toString('base64');
};

// Fonction pour obtenir le type MIME
const getMimeType = (filePath) => {
  const ext = path.extname(filePath).toLowerCase();
  const mimeTypes = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
    '.mp4': 'video/mp4',
    '.mpeg': 'video/mpeg',
    '.mov': 'video/quicktime',
    '.avi': 'video/x-msvideo',
    '.flv': 'video/x-flv',
    '.mpg': 'video/mpeg',
    '.webm': 'video/webm',
    '.wmv': 'video/x-ms-wmv',
    '.3gp': 'video/3gpp'
  };
  return mimeTypes[ext] || 'application/octet-stream';
};

// POST: Chat avec texte seul
router.post('/text', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    const result = await model.generateContent(message);
    const response = await result.response;
    const text = response.text();

    res.json({ response: text, type: 'text' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST: Chat avec image
router.post('/image', async (req, res) => {
  try {
    const { message, imageBase64, imageMimeType } = req.body;

    if (!message || !imageBase64) {
      return res.status(400).json({ error: 'Message and image are required' });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-pro-vision' });

    const imagePart = {
      inlineData: {
        data: imageBase64,
        mimeType: imageMimeType || 'image/jpeg'
      }
    };

    const result = await model.generateContent([message, imagePart]);
    const response = await result.response;
    const text = response.text();

    res.json({ response: text, type: 'image' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST: Chat avec vidéo
router.post('/video', async (req, res) => {
  try {
    const { message, videoBase64, videoMimeType } = req.body;

    if (!message || !videoBase64) {
      return res.status(400).json({ error: 'Message and video are required' });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-pro-vision' });

    const videoPart = {
      inlineData: {
        data: videoBase64,
        mimeType: videoMimeType || 'video/mp4'
      }
    };

    const result = await model.generateContent([message, videoPart]);
    const response = await result.response;
    const text = response.text();

    res.json({ response: text, type: 'video' });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
