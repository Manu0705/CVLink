import express from "express";
import multer from "multer";
import pdf from "pdf-parse";
import openai from "../config/openai.js";

const router = express.Router();
const upload = multer();

/* AI-based ATS Scoring & Resume Parsing */
router.post("/ats-ai", upload.single("resume"), async (req, res) => {
    try {
      if (!req.file) return res.status(400).json({ error: "No file uploaded" });
  
      const data = await pdf(req.file.buffer);
      const resumeText = data.text.trim();
      console.log("ATS PDF TEXT LENGTH:", resumeText.length);
  
      if (!resumeText) {
        return res.status(400).json({ error: "Resume PDF has no extractable text" });
      }
  
      const prompt = `
        You are an expert ATS and resume reviewer.
        Analyze the following resume text and return JSON with:
        - atsScore: number 0-100
        - missingKeywords: array of keywords
        - strengths: array of top strengths
        - recommendations: array of suggestions to improve ATS score
        Resume:
        ${resumeText}
      `;
  
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        temperature: 0
      });
  
      let aiResponse = completion.choices[0]?.message?.content || "";
  
      // Ensure valid JSON
      if (!aiResponse) {
        throw new Error("Empty OpenAI response");
      }
      
      let parsed;
      try {
        parsed = JSON.parse(aiResponse);
      } catch {
        const match = aiResponse.match(/\{[\s\S]*\}/);
        if (!match) {
          console.error("RAW OPENAI RESPONSE:", aiResponse);
          throw new Error("OpenAI did not return JSON");
        }
        parsed = JSON.parse(match[0]);
      }
  
      // Default safe values
      const safeResponse = {
        atsScore: aiResponse.atsScore || 50,
        missingKeywords: aiResponse.missingKeywords || [],
        strengths: aiResponse.strengths || [],
        recommendations: aiResponse.recommendations || []
      };
  
      res.json(safeResponse);
    } catch (err) {
        console.error("ATS ANALYSIS ERROR:");
        console.error(err.message);
        console.error(err.stack);
      
        res.status(500).json({
          error: "Failed to parse resume with AI",
          details: err.message 
        });
      }
});  

export default router;
