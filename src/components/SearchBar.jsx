function SearchBar({ search, setSearch }) {

  return (

    <div className="my-4">

      <input
        type="text"
        placeholder="Search student..."
        className="w-full border p-2 rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

    </div>

  );
}

export default SearchBar;