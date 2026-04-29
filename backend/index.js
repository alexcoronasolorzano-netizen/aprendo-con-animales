import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { SYSTEM_PROMPT, SECTION_PROMPTS } from './prompts.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' })); // Increased limit for base64 images

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
// We use gemini-2.5-flash as the default model for quick, rich responses
const MODEL_NAME = 'gemini-2.5-flash';

// Helper function to call Gemini
async function callGemini(systemInstruction, userPrompt, base64Image = null) {
  try {
    const contents = [];
    
    if (base64Image) {
      // Expecting format like: data:image/png;base64,iVBORw0KGgo...
      const mimeType = base64Image.split(';')[0].split(':')[1];
      const data = base64Image.split(',')[1];
      
      contents.push({
        role: 'user',
        parts: [
          { inlineData: { data, mimeType } },
          { text: userPrompt }
        ]
      });
    } else {
      contents.push({
        role: 'user',
        parts: [{ text: userPrompt }]
      });
    }

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
        maxOutputTokens: 800,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}

// Endpoints for each section
app.post('/api/letras', async (req, res) => {
  const { letra, animal } = req.body;
  try {
    const prompt = SECTION_PROMPTS.letras(letra, animal);
    const result = await callGemini(SYSTEM_PROMPT, prompt);
    res.json({ reply: result });
  } catch (err) {
    res.status(500).json({ error: 'Error generating response' });
  }
});

app.post('/api/silabas', async (req, res) => {
  const { silaba } = req.body;
  try {
    const prompt = SECTION_PROMPTS.silabas(silaba);
    const result = await callGemini(SYSTEM_PROMPT, prompt);
    res.json({ reply: result });
  } catch (err) {
    res.status(500).json({ error: 'Error generating response' });
  }
});

app.post('/api/palabras', async (req, res) => {
  const { animal, emoji } = req.body;
  try {
    const prompt = SECTION_PROMPTS.palabras(animal, emoji);
    const result = await callGemini(SYSTEM_PROMPT, prompt);
    res.json({ reply: result });
  } catch (err) {
    res.status(500).json({ error: 'Error generating response' });
  }
});

app.post('/api/cuentitos', async (req, res) => {
  const { titulo } = req.body;
  try {
    const prompt = SECTION_PROMPTS.cuentitos(titulo);
    const result = await callGemini(SYSTEM_PROMPT, prompt);
    res.json({ reply: result });
  } catch (err) {
    res.status(500).json({ error: 'Error generating response' });
  }
});

app.post('/api/dibujo', async (req, res) => {
  const { animal, imageBase64 } = req.body;
  try {
    const prompt = SECTION_PROMPTS.dibujo(animal);
    const result = await callGemini(SYSTEM_PROMPT, prompt, imageBase64);
    res.json({ reply: result });
  } catch (err) {
    res.status(500).json({ error: 'Error generating response' });
  }
});

app.post('/api/chat', async (req, res) => {
  const { message } = req.body;
  try {
    // Add context to the user's message using the chat_libre prompt guidelines
    const promptContext = SECTION_PROMPTS.chat_libre();
    const prompt = `${promptContext}\n\nPregunta de la niña: "${message}"`;
    const result = await callGemini(SYSTEM_PROMPT, prompt);
    res.json({ reply: result });
  } catch (err) {
    res.status(500).json({ error: 'Error generating response' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
