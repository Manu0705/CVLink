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
    const resumeText = (data.text || "").trim();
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
Respond only with valid JSON.

Resume:
${resumeText}
    `;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0
    });

    let aiResponseText = completion.choices?.[0]?.message?.content ?? "";

    if (!aiResponseText) {
      console.error("Empty OpenAI response");
      throw new Error("Empty OpenAI response");
    }

    // Try to parse JSON directly, otherwise extract JSON substring
    let parsed = null;
    try {
      parsed = JSON.parse(aiResponseText);
    } catch (err) {
      const match = aiResponseText.match(/\{[\s\S]*\}/);
      if (match) {
        try {
          parsed = JSON.parse(match[0]);
        } catch (err2) {
          console.error("Failed to parse JSON substring from OpenAI response", err2);
          parsed = null;
        }
      } else {
        parsed = null;
      }
    }

    const safeResponse = {
      atsScore: parsed?.atsScore ?? 50,
      missingKeywords: Array.isArray(parsed?.missingKeywords) ? parsed.missingKeywords : [],
      strengths: Array.isArray(parsed?.strengths) ? parsed.strengths : [],
      recommendations: Array.isArray(parsed?.recommendations) ? parsed.recommendations : []
    };

    return res.json(safeResponse);
  } catch (err) {
    console.error("ATS ANALYSIS ERROR:", err?.message ?? err);
    console.error(err?.stack ?? "");
    return res.status(500).json({
      error: "Failed to parse resume with AI",
      details: err?.message ?? String(err)
    });
  }
});

export default router;