function SearchBar({ search, setSearch }) {
  return (
    <div className="my-8">
      <input
        type="text"
        placeholder="Search for courses..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-1/2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}

export default SearchBar;