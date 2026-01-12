import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Button from "../components/Button";
import Card from "../components/Card";
import ATSMeter from "../components/ATSMeter";
import "../styles/landing.css";

const API_URL_AI = "/api/ats-ai";

export default function Landing() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [score, setScore] = useState(null);
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const [error, setError] = useState(null);

  const [activeRole, setActiveRole] = useState(null);


  const calculateATSAI = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);
    setScore(null);
    setRecommendations([]);

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await fetch(API_URL_AI, {
        method: "POST",
        body: formData
      });

      const data = await res.json();

      if (res.ok) {
        setScore(data.atsScore ?? 50);
        setRecommendations(data.recommendations ?? []);
      } else {
        setError(data.error || "Failed to analyze resume");
      }
    } catch (err) {
      console.error(err);
      setError("Server error during ATS analysis");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="landing-container">
      {/* HERO */}
      <section className="hero">
        <h1>
          AI-Powered Resume & LinkedIn Optimization
        </h1>
        <p>
          Built for professionals with 3+ years of experience to beat ATS
          systems and land more interviews.
        </p>

        {/* <div className="hero-actions">
          <button
            className="primary-btn"
            onClick={() => navigate("/resume-builder")}
          >
            Get Started
          </button>

          <button
            className="login-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        </div> */}
      </section>

      {/* ATS SCORE */}
      <section className="section">
        <h2>Check Your ATS Score</h2>

        <div className="ats-card">
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <button
            className="primary-btn"
            disabled={!file || loading}
            onClick={calculateATSAI}
          >
            {loading ? "Analyzing..." : "Calculate ATS Score"}
          </button>

          {error && <p className="error">{error}</p>}

          {score !== null && (
            <div className="ats-result">
              <ATSMeter score={score} />

              {recommendations.length > 0 && (
                <>
                  <h3>Recommendations</h3>
                  <ul>
                    {recommendations.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ROLES */}
      {/* <section className="section" href="#">
        <h2>Job Role-Specific Optimization</h2>

        <div className="login-btn role-grid">
          {[
            "Software Engineer",
            "Data Scientist",
            "QA Engineer",
            "Teacher",
            "Other Roles"
          ].map((role) => (
            <Card
              key={role}
              className="role-card"
              href="#"
              onClick={() =>
                navigate("/resume-builder", { state: { role } })
              }
            >
              {role}
            </Card>
          ))}
        </div> */}

<section className="section" href="#">
 <h2>Job Role-Specific Optimization</h2>
        <div className="login-btn role-grid">
  {[
    "Software Engineer",
    "Data Scientist",
    "QA Engineer",
    "Teacher",
    "Other Roles"
  ].map((role) => (
    <Card
      key={role}
      className={`role-card ${activeRole === role ? "active" : ""}`}
      onClick={() => {
        setActiveRole(role);
        navigate("/resume-builder", { state: { role } });
      }}
    >
      {role}
    </Card>
  ))}
</div>
</section>

      {/* </section> */}
    </main>
  );
}
