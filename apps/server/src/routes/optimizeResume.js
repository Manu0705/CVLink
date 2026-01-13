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

    // 1) Extract PDF text
    const data = await pdf(req.file.buffer);
    const resumeText = (data.text || "").trim();

    if (!resumeText) {
      return res.status(400).json({ error: "PDF has no extractable text" });
    }

    // 2) Build prompt for OpenAI
    const prompt = `
You are an expert resume and LinkedIn optimizer.
Given the following resume text, optimize it for ATS and readability.
Also provide LinkedIn profile improvement suggestions.
Respond in JSON ONLY like:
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

    let aiResponseText = completion.choices?.[0]?.message?.content ?? "";

    // Try parse JSON; if fails, extract object substring and parse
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
      optimizedResume: parsed?.optimizedResume ?? resumeText,
      linkedInSuggestions: Array.isArray(parsed?.linkedInSuggestions) ? parsed.linkedInSuggestions : []
    };

    res.json(safeResponse);
  } catch (err) {
    console.error("OPTIMIZE RESUME ERROR:", err);
    res.status(500).json({ error: "Failed to optimize resume", details: err?.message ?? String(err) });
  }
});

export default router;