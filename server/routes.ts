import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { analyzeRequestSchema, type AnalysisResult } from "@shared/schema";

// Configure multer for memory storage
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Prescription analysis endpoint
  app.post("/api/analyze", upload.single('image'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No image file provided" });
      }

      // Parse and validate request body
      const body = JSON.parse(req.body.models || '{}');
      const validation = analyzeRequestSchema.safeParse({ models: body });
      
      if (!validation.success) {
        return res.status(400).json({ error: "Invalid request format" });
      }

      const { models } = validation.data;

      // Check if at least one model is selected
      if (!models.llm && !models.trocr) {
        return res.status(400).json({ error: "At least one model must be selected" });
      }

      // TODO: Replace with actual ML model integration
      // For now, return mock data based on selected models
      const mockResult: AnalysisResult = {
        medicine: 'Amoxicillin',
        dosage: '625 mg',
        frequency: 'Three times daily',
        rxnorm_valid: true,
        dosage_valid: false,
        llm_confidence: models.llm ? 90.0 : 0,
        final_accuracy: models.llm && models.trocr ? 93.0 : (models.llm ? 88.0 : 85.0)
      };

      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 1500));

      res.json(mockResult);
    } catch (error) {
      console.error('Analysis error:', error);
      res.status(500).json({ error: "Failed to analyze prescription" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
