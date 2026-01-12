export default function Card({ children, onClick }) {
    return (
      <div
        onClick={onClick}
        style={{
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
          padding: "20px",
          cursor: onClick ? "pointer" : "default",
          backgroundColor: "#fff",
          boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
          minWidth: "160px"
        }}
      >
        {children}
      </div>
    );
  }
  