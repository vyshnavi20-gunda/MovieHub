export default function SearchBar({ value, setValue }) {
    return (
        <div className="search-container">
            <input
                className="search"
                placeholder="Search movies..."
                value={value}
                onChange={(e) => setValue(e.target.value)}
            />
        </div>
    );
}