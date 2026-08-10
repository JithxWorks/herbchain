import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '10mb' }));

  // Shared Gemini client initializer with telemetry user-agent
  const getGenAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY environment variable is not set.');
    }
    return new GoogleGenAI({
      apiKey: apiKey || 'dummy-key-for-dev',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  };

  // Health API
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // General Gemini text generation endpoint
  app.post('/api/gemini/generate', async (req, res) => {
    try {
      const { prompt, systemInstruction } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' });
      }

      const ai = getGenAI();
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          systemInstruction: systemInstruction || 'You are HerbChain AI, an expert in Ayurvedic herb supply chain, provenance, and botanical authenticity.',
        },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error('Error in /api/gemini/generate:', error);
      res.status(500).json({ error: error.message || 'Failed to generate response' });
    }
  });

  // Voice data extraction endpoint (Voice-first input for field collectors)
  app.post('/api/gemini/voice-parse', async (req, res) => {
    try {
      const { transcript } = req.body;
      if (!transcript) {
        return res.status(400).json({ error: 'Transcript is required' });
      }

      const ai = getGenAI();
      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Parse this spoken field entry into structured herb collection data: "${transcript}"`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              herbName: { type: Type.STRING, description: 'Common name of herb, e.g. Ashwagandha, Turmeric' },
              quantityKg: { type: Type.NUMBER, description: 'Quantity in kilograms' },
              sourceRegion: { type: Type.STRING, description: 'Location or region mentioned' },
              moistureContent: { type: Type.STRING, description: 'Moisture content percentage if mentioned' },
              collectorNotes: { type: Type.STRING, description: 'Clean summary of field observation notes' },
            },
            required: ['herbName', 'quantityKg'],
          },
        },
      });

      let parsed = {};
      try {
        parsed = JSON.parse(response.text || '{}');
      } catch (e) {
        parsed = { text: response.text };
      }

      res.json({ data: parsed });
    } catch (error: any) {
      console.error('Error in /api/gemini/voice-parse:', error);
      res.status(500).json({ error: error.message || 'Failed to parse voice transcript' });
    }
  });

  // Anomaly detector and risk analysis endpoint
  app.post('/api/gemini/anomaly-check', async (req, res) => {
    try {
      const { batchData, eventsData } = req.body;
      const ai = getGenAI();

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: `Analyze the following herb batch and lifecycle events for anomalies, mass balance mismatches, geographic spoofing, or timeline delays:
Batch: ${JSON.stringify(batchData)}
Events: ${JSON.stringify(eventsData)}`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              confidenceScore: { type: Type.NUMBER, description: 'Overall confidence score from 0-100' },
              riskLevel: { type: Type.STRING, description: 'LOW, MEDIUM, or HIGH' },
              summary: { type: Type.STRING, description: 'Executive summary of provenance integrity' },
              anomalies: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'List of specific detected anomalies or flags',
              },
              recommendations: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Recommended auditing actions',
              },
            },
            required: ['confidenceScore', 'riskLevel', 'summary'],
          },
        },
      });

      let jsonRes = {};
      try {
        jsonRes = JSON.parse(response.text || '{}');
      } catch (e) {
        jsonRes = { summary: response.text };
      }

      res.json({ result: jsonRes });
    } catch (error: any) {
      console.error('Error in /api/gemini/anomaly-check:', error);
      res.status(500).json({ error: error.message || 'Failed anomaly check' });
    }
  });

  // Chatbot Q&A assistant for batch provenance & Ayurvedic wisdom
  app.post('/api/gemini/chatbot', async (req, res) => {
    try {
      const { message, batchContext } = req.body;
      const ai = getGenAI();

      const prompt = `Context: ${batchContext ? JSON.stringify(batchContext) : 'HerbChain Platform'}
User Message: ${message}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You are HerbChain Assistant, an expert in Ayurvedic botanical verification, batch traceability, lab analysis (Withanolides, Curcumin), and supply chain integrity. Keep answers concise, informative, and evidence-backed.',
        },
      });

      res.json({ reply: response.text });
    } catch (error: any) {
      console.error('Error in /api/gemini/chatbot:', error);
      res.status(500).json({ error: error.message || 'Failed chat response' });
    }
  });

  // Vite integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`HerbChain server running on http://localhost:${PORT}`);
  });
}

startServer();
