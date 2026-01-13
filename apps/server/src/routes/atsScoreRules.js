import express from "express";
import multer from "multer";
import pdf from "pdf-parse";

const router = express.Router();
const upload = multer();

/* Simple ATS keyword rules */
const KEYWORDS = [
  "experience",
  "skills",
  "project",
  "responsibility",
  "team",
  "development",
  "analysis",
  "design"
];

router.post("/ats-score", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const data = await pdf(req.file.buffer);
    const text = (data.text || "").toLowerCase();

    let matched = 0;
    KEYWORDS.forEach((kw) => {
      if (text.includes(kw)) matched++;
    });

    const score = Math.round((matched / KEYWORDS.length) * 100);

    res.json({
      score,
      matchedKeywords: matched,
      totalKeywords: KEYWORDS.length
    });
  } catch (err) {
    console.error("ATS RULES ERROR:", err);
    res.status(500).json({ error: "Failed to parse resume" });
  }
});

export default router;