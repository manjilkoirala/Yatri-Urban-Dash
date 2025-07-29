"use client";
// components/SearchInput.js
import { useState, useEffect } from "react";

function SearchInput({ setSearchQuery }: any) {
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    // Debounce function
    const handler = setTimeout(() => {
      setSearchQuery(inputValue);
    }, 500); // Adjust delay as needed

    return () => clearTimeout(handler); // Clear previous timeout if input changes
  }, [inputValue, setSearchQuery]);

  const handleChange = (e: any) => {
    setInputValue(e.target.value);
  };

  return (
    <input
      type="text"
      value={inputValue}
      onChange={handleChange}
      placeholder="Search..."
      className="border rounded-md px-3 py-2"
    />
  );
}

export default SearchInput;
