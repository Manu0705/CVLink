import { useNavigate } from "react-router-dom";

export default function AISuggestions() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "40px" }}>
      <h1>AI Resume & LinkedIn Suggestions</h1>

      <ul>
        <li>Improve keyword density for ATS</li>
        <li>Rewrite experience using impact metrics</li>
        <li>Optimize LinkedIn headline & summary</li>
      </ul>

      <button onClick={() => navigate("/download")}>
        Continue to Download
      </button>
    </div>
  );
}
