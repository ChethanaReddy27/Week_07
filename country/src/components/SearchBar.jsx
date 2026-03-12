import { useEffect, useRef } from "react";

function SearchBar({ onSearch }) {

  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  function handleChange(e) {
    onSearch(e.target.value);
  }

  return (
    <input
      ref={inputRef}
      type="text"
      placeholder="Search country..."
      onChange={handleChange}
      style={{
        padding: "10px",
        width: "300px",
        marginBottom: "20px"
      }}
    />
  );
}

export default SearchBar;