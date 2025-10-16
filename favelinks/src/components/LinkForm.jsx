import { useState } from "react";

export default function LinkForm({ onAdd }) {
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const valid = name.trim() && url.trim();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!valid) return;
    onAdd({ name: name.trim(), url: url.trim() });
    setName("");
    setUrl("");
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <div style={fieldStyle}>
        <label style={labelStyle}>Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. MDN"
          style={inputStyle}
        />
      </div>

      <div style={fieldStyle}>
        <label style={labelStyle}>URL</label>
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="e.g. https://developer.mozilla.org"
          style={inputStyle}
        />
      </div>

      <button type="submit" disabled={!valid} style={{ ...buttonStyle, opacity: valid ? 1 : 0.5 }}>
        Submit
      </button>
    </form>
  );
}

const formStyle = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr auto",
  gap: 12,
};
const fieldStyle = { display: "flex", flexDirection: "column" };
const labelStyle = { fontSize: 12, color: "#6b7280", marginBottom: 6 };
const inputStyle = {
  border: "1px solid #d1d5db",
  borderRadius: 8,
  padding: "10px 12px",
  fontSize: 14,
  outline: "none",
};
const buttonStyle = {
  alignSelf: "end",
  height: 40,
  padding: "0 16px",
  border: "none",
  borderRadius: 10,
  background: "#111827",
  color: "white",
  cursor: "pointer",
};
