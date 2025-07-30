"use client";
import { useState, useEffect } from "react";

interface SearchInputProps {
  setSearchQuery: (query: string) => void;
  placeholder?: string;
}

function SearchInput({
  setSearchQuery,
  placeholder = "Search...",
}: SearchInputProps) {
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchQuery(inputValue);
    }, 500); // delay by 500 seconds

    return () => clearTimeout(handler);
  }, [inputValue, setSearchQuery]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  return (
    <input
      type="text"
      value={inputValue}
      onChange={handleChange}
      placeholder={placeholder}
      className="border rounded-md px-3 py-2"
    />
  );
}

export default SearchInput;
