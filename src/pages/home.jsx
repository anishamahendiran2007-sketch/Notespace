
import { useState } from "react";
import NoteCard from "../components/notecard.jsx";
import SearchBar from "../components/searchbar.jsx";
import { Link } from "react-router-dom";

function Home({ notes, onDelete, onEdit }) {
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [editingNote, setEditingNote] = useState(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Filter and sort notes
  const filteredNotes = notes
    .filter((note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase())
    )
    .filter((note) =>
      categoryFilter === "All" ||
      note.category === categoryFilter
    )
    .sort((a, b) =>
      sortOrder === "newest" ? b.id - a.id : a.id - b.id
    );

  // Category counts
  const personalCount = notes.filter(
    (note) => note.category === "Personal"
  ).length;

  const studyCount = notes.filter(
    (note) => note.category === "Study"
  ).length;

  const workCount = notes.filter(
    (note) => note.category === "Work"
  ).length;

  const otherCount = notes.filter(
    (note) => note.category === "Other"
  ).length;

  // Start editing
  const startEdit = (note) => {
    setEditingNote(note.id);
    setTitle(note.title);
    setContent(note.content);
  };

  // Save edited note
  const saveEdit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please fill in both fields!");
      return;
    }

    const existingNote = notes.find(
      (note) => note.id === editingNote
    );

    if (!existingNote) return;

    onEdit({
      ...existingNote,
      title: title.trim(),
      content: content.trim()
    });

    setEditingNote(null);
    setTitle("");
    setContent("");
  };

  return (
    <main className="container">

      <h1>NoteSpace – Your Personal Notebook 📝</h1>

      <p className="home-subtitle">
        Organize your thoughts, save your ideas, and stay productive.
      </p>

      <p className="welcome-message">
        Welcome back! Ready to capture something new? ✨
      </p>

      {/* DASHBOARD */}
      <div className="dashboard-stats">

        <div className="stat-card">
          <span>📝</span>
          <h2>{notes.length}</h2>
          <p>Total Notes</p>
        </div>

        <div className="stat-card">
          <span>🕒</span>
          <h2>
            {notes.length > 0
              ? notes[notes.length - 1].title
              : "—"}
          </h2>
          <p>Recently Added</p>
        </div>

        <div className="stat-card">
          <span>💾</span>
          <h2>Active</h2>
          <p>Local Storage</p>
        </div>

      </div>

      {/* CATEGORY STATISTICS */}
      <div className="category-stats">

        <div
          className={`category-stat ${categoryFilter === "Personal" ? "active-category" : ""}`}
          onClick={() =>
            setCategoryFilter(categoryFilter === "Personal" ? "All" : "Personal")
          }
        >
          <h3>{personalCount}</h3>
          <p>Personal</p>
        </div>

        <div
          className={`category-stat ${categoryFilter === "Study" ? "active-category" : ""}`}
          onClick={() =>
            setCategoryFilter(categoryFilter === "Study" ? "All" : "Study")
          }
        >
          <h3>{studyCount}</h3>
          <p>Study</p>
        </div>

        <div
          className={`category-stat ${categoryFilter === "Work" ? "active-category" : ""}`}
          onClick={() =>
            setCategoryFilter(categoryFilter === "Work" ? "All" : "Work")
          }
        >
          <h3>{workCount}</h3>
          <p>Work</p>
        </div>

        <div
          className={`category-stat ${categoryFilter === "Other" ? "active-category" : ""}`}
          onClick={() =>
            setCategoryFilter(categoryFilter === "Other" ? "All" : "Other")
          }
        >
          <h3>{otherCount}</h3>
          <p>Other</p>
        </div>

      </div>

      {/* SEARCH */}
      <SearchBar
        search={search}
        setSearch={setSearch}
        onSearch={() => setSearch(search.trim())}
      />

      {search && (
        <button
          type="button"
          className="clear-search"
          onClick={() => setSearch("")}
        >
          ✕ Clear Search
        </button>
      )}

      {/* CATEGORY FILTER */}
      <div className="category-filter">
        <label htmlFor="categoryFilter">Filter Category:</label>

        <select
          id="categoryFilter"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Personal">Personal</option>
          <option value="Study">Study</option>
          <option value="Work">Work</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* SORT */}
      <div className="sort-container">
        <label htmlFor="sortNotes">Sort by:</label>

        <select
          id="sortNotes"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {/* NOTES COUNT */}
      <p className="notes-count">
        Showing {filteredNotes.length} of {notes.length} notes
      </p>

      <Link to="/add" className="add-button">
        + Create New Note
      </Link>

      {/* EDIT FORM */}
      {editingNote !== null && (
        <form className="note-form" onSubmit={saveEdit}>
          <h2>Edit Note</h2>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title"
          />

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your note..."
          />

          <button type="submit">Save Changes</button>

          <button
            type="button"
            onClick={() => {
              setEditingNote(null);
              setTitle("");
              setContent("");
            }}
          >
            Cancel
          </button>
        </form>
      )}

      {/* NOTES DISPLAY */}
      <div className="notes-grid">
        {filteredNotes.length > 0 ? (
          filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onDelete={onDelete}
              onEdit={startEdit}
            />
          ))
        ) : (
          <div className="empty-state">
            <span className="empty-icon">📝</span>
            <h2>No notes found!</h2>
            <p>Your ideas deserve a place. Create your first note!</p>

            <Link to="/add" className="add-button">
              + Create Your First Note
            </Link>
          </div>
        )}
      </div>

    </main>
  );
}

export default Home;
