import { VscAccount } from "react-icons/vsc";
import StarBorder from "./StarBorder";
import { VscChevronDown } from "react-icons/vsc";
import { GoSun } from "react-icons/go";
import React, { useState, useEffect } from "react";
import { useSearch } from "./SearchContext";

const Header = () => {
  const {
    searchTerm,
    setSearchTerm,
    searchResults,
    performSearch,
    clearSearch,
    isSearching,
  } = useSearch();
  const [localSearchTerm, setLocalSearchTerm] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Handle search input change
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearchTerm(value);
    setSearchTerm(value);

    if (value.trim()) {
      setShowResults(true);
    } else {
      setShowResults(false);
      clearSearch();
    }
  };

  // Handle search button click
  const handleSearchClick = () => {
    if (localSearchTerm.trim()) {
      // Scroll to Recent Bookmarks section where search results are displayed
      const recentBookmarksElement = document.querySelector(
        '[data-section="recent-bookmarks"]'
      );
      if (recentBookmarksElement) {
        recentBookmarksElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else {
        // Fallback: scroll to Page2 section
        const page2Element = document.querySelector('[data-section="page2"]');
        if (page2Element) {
          page2Element.scrollIntoView({ behavior: "smooth" });
        } else {
          // If no data attribute, scroll to approximate location
          window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
        }
      }
      setShowResults(false);
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearchClick();
    }
  };

  // Handle profile dropdown toggle
  const toggleProfileDropdown = () => {
    setShowProfileDropdown(!showProfileDropdown);
  };

  // Handle profile menu actions
  const handleProfileClick = () => {
    console.log("Profile clicked");
    setShowProfileDropdown(false);
    // Add your profile navigation logic here
  };

  const handleLogoutClick = () => {
    console.log("Logout clicked");
    setShowProfileDropdown(false);
    // Add your logout logic here
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const searchContainer = document.querySelector(".search-container");
      const profileContainer = document.querySelector(".profile-container");

      if (searchContainer && !searchContainer.contains(event.target)) {
        setShowResults(false);
      }

      if (profileContainer && !profileContainer.contains(event.target)) {
        setShowProfileDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="dash_head">
      {/* Logo */}
      <div className="logo">Savvio</div>

      {/* Search Section */}
      <div className="input_div search-container relative">
        <input
          type="text"
          className="input"
          placeholder="Search bookmarks.."
          value={localSearchTerm}
          onChange={handleSearchChange}
          onKeyPress={handleKeyPress}
        />
        <StarBorder
          as="button"
          className="search-button"
          color="cyan"
          speed="5s"
          onClick={handleSearchClick}
        >
          Search
        </StarBorder>

        {/* Search Results Dropdown */}
        {showResults && localSearchTerm && (
          <div className="search-results-dropdown">
            {isSearching ? (
              <div className="p-4 text-center text-gray-500">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-cyan-500 mx-auto mb-2"></div>
                Searching...
              </div>
            ) : searchResults.length > 0 ? (
              <div className="p-2">
                <div className="text-sm text-gray-500 px-3 py-2 border-b">
                  Found {searchResults.length} bookmark
                  {searchResults.length !== 1 ? "s" : ""}
                </div>
                {searchResults.slice(0, 8).map((bookmark) => (
                  <div
                    key={bookmark.id}
                    className="p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-b-0"
                    onClick={() => {
                      window.open(bookmark.url, "_blank");
                      setShowResults(false);
                    }}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="text-2xl">{bookmark.favicon}</div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-gray-800 truncate">
                          {bookmark.title}
                        </h4>
                        <p className="text-sm text-gray-600 truncate">
                          {bookmark.description}
                        </p>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                            {bookmark.folder}
                          </span>
                          <span className="text-xs text-gray-500">
                            {bookmark.views} views
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {searchResults.length > 8 && (
                  <div className="p-3 text-center">
                    <button
                      onClick={handleSearchClick}
                      className="text-cyan-600 hover:text-cyan-800 text-sm font-medium"
                    >
                      View all {searchResults.length} results
                    </button>
                  </div>
                )}
              </div>
            ) : localSearchTerm ? (
              <div className="p-4 text-center text-gray-500">
                <div className="text-lg mb-2">🔍</div>
                <p>No bookmarks found for "{localSearchTerm}"</p>
                <p className="text-sm mt-1">Try different keywords</p>
              </div>
            ) : null}
          </div>
        )}
      </div>

      {/* Right Side Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {/* Theme Toggle */}
        <div className="Dark_Light">
          <GoSun className="w-5 h-5" />
        </div>

        {/* Profile Section */}
        <div className="profile-container relative">
          <div className="profile" onClick={toggleProfileDropdown}>
            <VscAccount className="w-5 h-5" />
            <p>My profile</p>
            <VscChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                showProfileDropdown ? "rotate-180" : ""
              }`}
            />
          </div>

          {/* Profile Dropdown */}
          {showProfileDropdown && (
            <div className="profile-dropdown absolute right-0 top-full mt-2 bg-white rounded-lg shadow-lg border border-gray-200 min-w-48 z-50 py-2">
              <button
                onClick={handleProfileClick}
                className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors duration-200 flex items-center space-x-3"
              >
                <VscAccount className="w-4 h-4 text-gray-600" />
                <span className="text-gray-800 font-medium">Profile</span>
              </button>
              <hr className="border-gray-100 my-1" />
              <button
                onClick={handleLogoutClick}
                className="logout-btn w-full text-left px-4 py-3 hover:bg-red-50 transition-colors duration-200 flex items-center space-x-3 text-red-600"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
                <span className="font-medium">Log out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
