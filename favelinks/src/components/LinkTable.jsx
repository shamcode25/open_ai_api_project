export default function LinkTable({ links, onDelete }) {
  if (!links.length) {
    return (
      <div style={emptyStyle}>
        <p>No links yet—add your first one below 👇</p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thTd}>Name</th>
            <th style={thTd}>URL</th>
            <th style={{ ...thTd, width: 120 }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {links.map((link) => (
            <tr key={link.id}>
              <td style={thTd}>{link.name}</td>
              <td style={thTd}>
                <a href={sanitize(link.url)} target="_blank" rel="noopener noreferrer">
                  {link.url}
                </a>
              </td>
              <td style={thTd}>
                <button style={dangerBtn} onClick={() => onDelete(link.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function sanitize(url) {
  if (!/^https?:\/\//i.test(url)) return `https://${url}`;
  return url;
}

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  background: "#fff",
  border: "1px solid #eee",
  borderRadius: 12,
  overflow: "hidden",
};
const thTd = {
  textAlign: "left",
  padding: "12px 14px",
  borderBottom: "1px solid #eee",
  verticalAlign: "middle",
  fontSize: 14,
};
const emptyStyle = {
  border: "1px dashed #cfd4dc",
  background: "#fafbff",
  color: "#6b7280",
  padding: 18,
  borderRadius: 12,
};
const dangerBtn = {
  background: "#ef4444",
  border: "none",
  color: "white",
  padding: "8px 12px",
  borderRadius: 8,
  cursor: "pointer",
};
