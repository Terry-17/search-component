import React from "react";
import { useState, useEffect } from "react";

const Search = () => {
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);

  const fetchUsers = async (searchValue) => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      const data = await response.json();
      const filtered = data.filter((user) =>
        user.name.toLowerCase().includes(searchValue.toLowerCase())
      );
      setResults(filtered);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    if (input.trim() !== "") {
      fetchUsers(input);
    } else {
      setResults([]);
    }
  }, [input]);

  const handleChange = (value) => {
    setInput(value);
  };

  const handleSelect = (name) => {
    setInput(name);
    setResults([]);
  };

  return (
    <>
      <div className="flex justify-center items-center w-full py-6 bg-gray-100">
        <div className="relative w-full max-w-md">
          <input
            type="text"
            value={input}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Search"
            className="w-full px-4 py-2 pl-10 pr-4 text-gray-700 border border-gray-300 rounded-lg shadow-sm focus:outline-none bg-white"
          />

 

          {results.length > 0 && (
            <div className="absolute w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto z-10">
              {results.map((user) => (
                <p
                  key={user.id}
                  onClick={() => handleSelect(user.name)}
                  className="px-4 py-2 hover:bg-blue-100 cursor-pointer transition"
                >
                  {user.name}
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Search;
