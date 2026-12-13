
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddNote({ addNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
const [category, setCategory] = useState("Personal");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please fill in both fields!");
      return;
    }

    addNote({
  id: Date.now(),
  title,
  content,
  category,
  date: new Date().toLocaleDateString(),
});

    navigate("/");
  };

  return (
    <main className="container">
      <h1>Create a New Note</h1>

     <form onSubmit={handleSubmit} className="note-form">

  <input
    type="text"
    placeholder="Note title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
  />

  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
  >
    <option value="Personal">Personal</option>
    <option value="Study">Study</option>
    <option value="Work">Work</option>
    <option value="Other">Other</option>
  </select>

       <textarea
  placeholder="Write your note..."
  value={content}
  maxLength={2000}
  onChange={(e) => setContent(e.target.value)}
/> <div className="text-count">
  <span>
    Words: {content.trim() ? content.trim().split(/\s+/).length : 0}
  </span>

  <span>
    Characters: {content.length} / 2000
  </span>

  <span>
    Remaining: {2000 - content.length}
  </span>
</div>

        <button type="submit">Save Note</button>
      </form>
    </main>
  );
}

export default AddNote;
