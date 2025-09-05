import React, { createContext, useContext, useState } from "react";

// Create the SearchContext
const SearchContext = createContext();

// Custom hook to use the SearchContext
export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearch must be used within a SearchProvider");
  }
  return context;
};

// SearchProvider component
export const SearchProvider = ({ children }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // Function to perform search across all bookmarks
  const performSearch = (term, bookmarks = []) => {
    if (!term.trim()) {
      setSearchResults([]);
      setIsSearching(false);
      return [];
    }

    setIsSearching(true);
    const lowercaseTerm = term.toLowerCase();

    const filtered = bookmarks.filter((bookmark) => {
      return (
        bookmark.title.toLowerCase().includes(lowercaseTerm) ||
        bookmark.description.toLowerCase().includes(lowercaseTerm) ||
        bookmark.url.toLowerCase().includes(lowercaseTerm) ||
        bookmark.folder.toLowerCase().includes(lowercaseTerm)
      );
    });

    setSearchResults(filtered);
    return filtered;
  };

  // Function to clear search
  const clearSearch = () => {
    setSearchTerm("");
    setSearchResults([]);
    setIsSearching(false);
  };

  const value = {
    searchTerm,
    setSearchTerm,
    searchResults,
    setSearchResults,
    isSearching,
    setIsSearching,
    performSearch,
    clearSearch,
  };

  return (
    <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
  );
};
