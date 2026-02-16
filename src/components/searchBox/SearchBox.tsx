import './SearchBox.css'
const SearchBox = ({ setSearch }: { setSearch: (search: string) => void }) => {
  return (
    <div className="InputContainer">
      <input
        placeholder="Search.."
        id="input"
        className="input"
        name="text"
        type="text"
        onChange={e => setSearch(e.target.value)}
      />
    </div>
  );
};

export default SearchBox;
