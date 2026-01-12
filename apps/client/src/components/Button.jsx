export default function Button({
    children,
    onClick,
    type = "button",
    disabled = false
  }) {
    return (
      <button
        type={type}
        disabled={disabled}
        onClick={onClick}
        style={{
          padding: "10px 16px",
          borderRadius: "6px",
          border: "none",
          cursor: disabled ? "not-allowed" : "pointer",
          backgroundColor: disabled ? "#ccc" : "#2563eb",
          color: "#fff",
          fontWeight: "600"
        }}
      >
        {children}
      </button>
    );
  }
  