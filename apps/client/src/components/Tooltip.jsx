export default function Tooltip({ text }) {
    return (
      <span
        style={{
          marginLeft: "6px",
          fontSize: "12px",
          color: "#6b7280"
        }}
        title={text}
      >
        ⓘ
      </span>
    );
  }
  