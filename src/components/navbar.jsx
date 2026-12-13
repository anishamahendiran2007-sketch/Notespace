
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        📝 NoteSpace
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/add">Add Note</Link>
        <Link to="/about">About</Link>
      </div>
    </nav>
  );
}

export default Navbar;
