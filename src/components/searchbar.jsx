function SearchBar({ search, setSearch, onSearch }) {
  return (
    <form
      className="search-container"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
    >
      <input
        type="text"
        className="search-bar"
        placeholder="Search your notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button type="submit" className="search-button">
        🔍 Search
      </button>
    </form>
  );
}

export default SearchBar;