const SearchInput = ({ value, onChange }) => (
  <input
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder="Search by RS Code or Name"
    className="border p-2 rounded w-full"
  />
);
export default SearchInput;