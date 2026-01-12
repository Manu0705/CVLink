import express from "express";
import multer from "multer";
import pdf from "pdf-parse";
import openai from "../config/openai.js";

const router = express.Router();
const upload = multer();

/**
 * POST /api/optimize-resume
 * Body: multipart/form-data { resume: PDF, linkedinUrl?: string }
 * Returns: { optimizedResume: string, linkedInSuggestions: array }
 */
router.post("/optimize-resume", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ error: "No resume file uploaded" });

    const linkedinUrl = req.body.linkedinUrl || "";

    // 1️⃣ Extract PDF text
    const data = await pdf(req.file.buffer);
    const resumeText = data.text.trim();

    if (!resumeText) {
      return res.status(400).json({ error: "PDF has no extractable text" });
    }

    // 2️⃣ Build prompt for OpenAI
    const prompt = `
      You are an expert resume and LinkedIn optimizer.
      Given the following resume text, optimize it for ATS and readability.
      Also provide LinkedIn profile improvement suggestions.
      Respond in JSON:
      {
        "optimizedResume": "<enhanced resume text>",
        "linkedInSuggestions": ["suggestion1", "suggestion2"]
      }
      Resume:
      ${resumeText}
      LinkedIn URL: ${linkedinUrl}
    `;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.3
    });

    let aiResponse = completion.choices[0]?.message?.content || "";

    // Safe JSON parsing
    try {
      aiResponse = JSON.parse(aiResponse);
    } catch {
      const match = aiResponse.match(/\{.*\}/s);
      if (match) {
        try {
          aiResponse = JSON.parse(match[0]);
        } catch {
          aiResponse = {};
        }
      } else {
        aiResponse = {};
      }
    }

    const safeResponse = {
      optimizedResume: aiResponse.optimizedResume || resumeText,
      linkedInSuggestions: aiResponse.linkedInSuggestions || []
    };

    res.json(safeResponse);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to optimize resume" });
  }
});

export default router;
