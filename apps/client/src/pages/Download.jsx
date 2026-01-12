import { useState } from "react";

export default function Download() {
  const [optimizedResume, setOptimizedResume] = useState(
    localStorage.getItem("optimizedResume") || ""
  );
  const [linkedInSuggestions, setLinkedInSuggestions] = useState(
    JSON.parse(localStorage.getItem("linkedInSuggestions") || "[]")
  );

  // Download optimized resume as .txt (PDF generation can be added later)
  const downloadResume = () => {
    const blob = new Blob([optimizedResume], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Optimized_Resume.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  // Download LinkedIn suggestions as .txt
  const downloadLinkedIn = () => {
    const blob = new Blob([linkedInSuggestions.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "LinkedIn_Suggestions.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ padding: "40px", maxWidth: "700px", margin: "auto" }}>
      <h1>Your Optimized Files</h1>

      {optimizedResume ? (
        <>
          <div style={{ marginTop: "20px" }}>
            <button onClick={downloadResume}>Download Optimized Resume</button>
          </div>

          {linkedInSuggestions.length > 0 && (
            <div style={{ marginTop: "20px" }}>
              <button onClick={downloadLinkedIn}>Download LinkedIn Suggestions</button>
            </div>
          )}
        </>
      ) : (
        <p>No optimized resume found. Go back to Resume Builder.</p>
      )}
    </div>
  );
}
