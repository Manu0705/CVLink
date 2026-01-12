export default function ATSMeter({ score = 0 }) {
    return (
      <div style={{ marginTop: "20px", maxWidth: "300px" }}>
        <p>
          ATS Score: <strong>{score}%</strong>
        </p>
  
        <div
          style={{
            height: "12px",
            background: "#e5e7eb",
            borderRadius: "6px",
            overflow: "hidden"
          }}
        >
          <div
            style={{
              width: `${score}%`,
              height: "100%",
              background:
                score > 70 ? "#16a34a" : score > 40 ? "#f59e0b" : "#dc2626"
            }}
          />
        </div>
      </div>
    );
  }
  