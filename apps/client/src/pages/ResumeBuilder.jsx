import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Input from "../components/Input.jsx";
import Button from "../components/Button.jsx";
import "../styles/resume-builder.css";

const API_URL_OPTIMIZE = "/api/optimize-resume";

export default function ResumeBuilder() {
  const location = useLocation();
  const navigate = useNavigate();
  const role = location.state?.role || "General";

  const [resume, setResume] = useState(null);
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [optimizedResume, setOptimizedResume] = useState("");
  const [linkedinSuggestions, setLinkedinSuggestions] = useState([]);
  const [error, setError] = useState(null);

  const optimizeResume = async () => {
    if (!resume) return;

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("linkedinUrl", linkedinUrl);

    try {
      const res = await fetch(API_URL_OPTIMIZE, {
        method: "POST",
        body: formData
      });

      const data = await res.json();

      if (res.ok) {
        setOptimizedResume(data.optimizedResume);
        setLinkedinSuggestions(data.linkedInSuggestions);

        localStorage.setItem("optimizedResume", data.optimizedResume);
        localStorage.setItem(
          "linkedInSuggestions",
          JSON.stringify(data.linkedInSuggestions)
        );
      } else {
        setError(data.error || "Failed to optimize resume");
      }
    } catch (err) {
      console.error(err);
      setError("Server error during optimization");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="rb-container">
      {/* HEADER */}
      <section className="rb-header">
        <h1>Resume Builder</h1>
        <p>
          Target Role: <strong>{role}</strong>
        </p>
      </section>

      {/* FORM */}
      <section className="rb-card">
        <div className="rb-field">
          <label>Upload Resume (PDF)</label>
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setResume(e.target.files[0])}
          />
        </div>

        <div className="rb-field">
          <label>LinkedIn Profile URL (optional)</label>
          <Input
            placeholder="https://linkedin.com/in/your-profile"
            value={linkedinUrl}
            onChange={(e) => setLinkedinUrl(e.target.value)}
          />
        </div>

        <Button disabled={!resume || loading} onClick={optimizeResume}>
          {loading ? "Optimizing..." : "Optimize with AI"}
        </Button>

        {error && <p className="rb-error">{error}</p>}
      </section>

      {/* RESULTS */}
      {optimizedResume && (
        <section className="rb-results">
          <h2>Optimized Resume</h2>

          <pre className="rb-output">
            {optimizedResume}
          </pre>

          {linkedinSuggestions.length > 0 && (
            <>
              <h3>LinkedIn Suggestions</h3>
              <ul className="rb-list">
                {linkedinSuggestions.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </>
          )}

          <Button onClick={() => navigate("/download")}>
            Continue to Download
          </Button>
        </section>
      )}
    </main>
  );
}
