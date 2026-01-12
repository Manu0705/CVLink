export default function Input({ type = "text", ...props }) {
    return (
      <input
        type={type}
        {...props}
        style={{
          padding: "10px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          width: "100%",
          maxWidth: "320px"
        }}
      />
    );
  }
  