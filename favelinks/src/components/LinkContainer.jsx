import LinkTable from "./LinkTable";
import LinkForm from "./LinkForm";

export default function LinkContainer({ links, onAdd, onDelete }) {
  return (
    <section>
      <LinkTable links={links} onDelete={onDelete} />
      <hr style={{ margin: "20px 0", border: 0, borderTop: "1px solid #eee" }} />
      <h2 style={{ marginTop: 0 }}>Add a new URL</h2>
      <LinkForm onAdd={onAdd} />
    </section>
  );
}
