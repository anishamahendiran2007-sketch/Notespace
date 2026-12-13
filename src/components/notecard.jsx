
function NoteCard({ note, onDelete, onEdit }) {
  return (
    <div className="note-card">
    <h3>{note.title}</h3>

<span className="note-category">
  {note.category || "Uncategorized"}
</span>

<p>{note.content}</p>
{note.date && (
  <small className="note-date">
    📅 Created: {note.date}
  </small>
)} 

      <div className="note-actions">
        <button
          type="button"
          onClick={() => {
            console.log("Edit clicked:", note.id);
            onEdit(note);
          }}
        >
          ✏️ Edit
        </button>

        <button
          type="button"
onClick={() => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this note?"
  );

  if (confirmDelete) {
    onDelete(note.id);
  }
}}
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

export default NoteCard;
