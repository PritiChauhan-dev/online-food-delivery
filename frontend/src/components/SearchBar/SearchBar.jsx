import "./SearchBar.css";

const SearchBar = ({ search, setSearch }) => {
    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Search your favourite food..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>
    );
};

export default SearchBar;