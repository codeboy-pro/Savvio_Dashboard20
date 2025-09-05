import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useSearch } from "./SearchContext";

import {
  FaPlus,
  FaBookmark,
  FaSearch,
  FaEllipsisV,
  FaStar,
  FaGlobe,
  FaFolder,
  FaHeart,
  FaLink,
  FaEye,
  FaTrash,
  FaEdit,
  FaChevronRight,
  FaFilter,
  FaSort,
  FaTimes,
  FaExternalLinkAlt,
  FaClock,
} from "react-icons/fa";
import AnimatedList from "./AnimatedList";

const Page2 = () => {
  const {
    searchTerm,
    setSearchTerm,
    performSearch,
    searchResults,
    isSearching,
  } = useSearch();
  const [folders, setFolders] = useState([
    {
      id: 1,
      name: "Development",
      bookmarks: 4, // React, Vue, TypeScript, GitHub
      color: "from-purple-500 to-pink-500",
      icon: "code",
      description: "Coding resources and tools",
      favorite: true,
    },
    {
      id: 2,
      name: "Design",
      bookmarks: 4, // Figma, Adobe Color, Dribbble, Unsplash
      color: "from-blue-500 to-cyan-500",
      icon: "design",
      description: "UI/UX inspiration and assets",
      favorite: false,
    },
    {
      id: 3,
      name: "Learning",
      bookmarks: 4, // JavaScript ES2024, FreeCodeCamp, MDN, Coursera
      color: "from-green-500 to-emerald-500",
      icon: "book",
      description: "Educational content and courses",
      favorite: true,
    },
  ]);

  const [recentBookmarks, setRecentBookmarks] = useState([
    {
      id: 1,
      title: "React Documentation",
      url: "https://react.dev",
      description: "Official React documentation with latest updates",
      favicon: "⚛️",
      folder: "Development",
      addedAt: "2 hours ago",
      views: 24,
      favorite: true,
    },
    {
      id: 2,
      title: "Figma Design System",
      url: "https://figma.com",
      description: "Professional design system for modern apps",
      favicon: "🎨",
      folder: "Design",
      addedAt: "1 day ago",
      views: 15,
      favorite: false,
    },
    {
      id: 3,
      title: "JavaScript ES2024 Features",
      url: "https://javascript.info",
      description: "Latest JavaScript features and best practices",
      favicon: "📚",
      folder: "Learning",
      addedAt: "3 days ago",
      views: 8,
      favorite: true,
    },
    {
      id: 4,
      title: "Vue.js Guide",
      url: "https://vuejs.org",
      description: "The Progressive JavaScript Framework",
      favicon: "💚",
      folder: "Development",
      addedAt: "1 day ago",
      views: 18,
      favorite: false,
    },
    {
      id: 5,
      title: "TypeScript Handbook",
      url: "https://typescriptlang.org",
      description: "TypeScript is JavaScript with syntax for types",
      favicon: "🔷",
      folder: "Development",
      addedAt: "2 days ago",
      views: 32,
      favorite: true,
    },
    {
      id: 6,
      title: "Adobe Color",
      url: "https://color.adobe.com",
      description: "Create beautiful color palettes and themes",
      favicon: "🌈",
      folder: "Design",
      addedAt: "3 hours ago",
      views: 12,
      favorite: true,
    },
    {
      id: 7,
      title: "Dribbble",
      url: "https://dribbble.com",
      description: "Discover the world's top designers & creatives",
      favicon: "🏀",
      folder: "Design",
      addedAt: "5 hours ago",
      views: 9,
      favorite: false,
    },
    {
      id: 8,
      title: "FreeCodeCamp",
      url: "https://freecodecamp.org",
      description: "Learn to code for free with millions of other people",
      favicon: "🔥",
      folder: "Learning",
      addedAt: "1 week ago",
      views: 45,
      favorite: true,
    },
    {
      id: 9,
      title: "MDN Web Docs",
      url: "https://developer.mozilla.org",
      description: "The best place to learn web technologies",
      favicon: "📖",
      folder: "Learning",
      addedAt: "2 days ago",
      views: 28,
      favorite: false,
    },
    {
      id: 10,
      title: "GitHub",
      url: "https://github.com",
      description: "Where the world builds software",
      favicon: "🐙",
      folder: "Development",
      addedAt: "1 hour ago",
      views: 67,
      favorite: true,
    },
    {
      id: 11,
      title: "Unsplash",
      url: "https://unsplash.com",
      description: "Beautiful, free images and photos",
      favicon: "📸",
      folder: "Design",
      addedAt: "4 hours ago",
      views: 15,
      favorite: false,
    },
    {
      id: 12,
      title: "Coursera",
      url: "https://coursera.org",
      description: "Build skills with courses from top universities",
      favicon: "🎓",
      folder: "Learning",
      addedAt: "3 days ago",
      views: 22,
      favorite: true,
    },
  ]);

  const [showAddFolder, setShowAddFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [activeTab, setActiveTab] = useState("all");
  const [showBookmarkModal, setShowBookmarkModal] = useState(false);
  const [showNewCollectionModal, setShowNewCollectionModal] = useState(false);
  const [selectedFolderBookmarks, setSelectedFolderBookmarks] = useState([]);
  const [editingBookmark, setEditingBookmark] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  // Separate search state for folders/collections
  const [folderSearchTerm, setFolderSearchTerm] = useState("");

  // Bookmark form state variables
  const [newBookmarkTitle, setNewBookmarkTitle] = useState("");
  const [newBookmarkUrl, setNewBookmarkUrl] = useState("");
  const [newBookmarkDescription, setNewBookmarkDescription] = useState("");
  const [newBookmarkCollection, setNewBookmarkCollection] = useState("");

  const gradients = [
    "from-purple-500 to-pink-500",
    "from-blue-500 to-cyan-500",
    "from-green-500 to-emerald-500",
    "from-orange-500 to-red-500",
    "from-indigo-500 to-purple-500",
    "from-teal-500 to-blue-500",
    "from-rose-500 to-pink-500",
    "from-amber-500 to-orange-500",
    "from-lime-500 to-green-500",
    "from-sky-500 to-blue-500",
    "from-violet-500 to-purple-500",
    "from-emerald-500 to-teal-500",
    "from-fuchsia-500 to-pink-500",
    "from-cyan-500 to-blue-500",
    "from-yellow-500 to-amber-500",
  ];

  const bookmarkCardColors = [
    "from-rose-100 to-rose-200 border-rose-300",
    "from-blue-100 to-blue-200 border-blue-300",
    "from-green-100 to-green-200 border-green-300",
    "from-yellow-100 to-yellow-200 border-yellow-300",
    "from-purple-100 to-purple-200 border-purple-300",
    "from-indigo-100 to-indigo-200 border-indigo-300",
    "from-pink-100 to-pink-200 border-pink-300",
    "from-teal-100 to-teal-200 border-teal-300",
  ];

  // Search integration effect
  useEffect(() => {
    if (searchTerm) {
      performSearch(searchTerm, recentBookmarks);
    }
  }, [searchTerm, recentBookmarks, performSearch]);

  const addFolder = () => {
    if (newFolderName.trim()) {
      const randomGradient =
        gradients[Math.floor(Math.random() * gradients.length)];
      const newFolder = {
        id: Date.now(),
        name: newFolderName.trim(),
        bookmarks: 0,
        color: randomGradient,
        icon: "folder",
        description: "New bookmark collection",
        favorite: false,
      };
      setFolders([...folders, newFolder]);
      setNewFolderName("");
      setShowAddFolder(false);
      // Show success feedback (you could add a toast notification here)
      console.log(`Created new collection: ${newFolder.name}`);
    }
  };

  const addBookmark = () => {
    if (newBookmarkTitle.trim() && newBookmarkUrl.trim()) {
      // Validate URL format
      try {
        new URL(newBookmarkUrl);
      } catch {
        alert("Please enter a valid URL");
        return;
      }

      const newBookmark = {
        id: Date.now(),
        title: newBookmarkTitle.trim(),
        url: newBookmarkUrl.trim(),
        description:
          newBookmarkDescription.trim() || "No description available",
        favicon: "🔖",
        folder: newBookmarkCollection || "General",
        addedAt: new Date().toLocaleDateString(),
        views: Math.floor(Math.random() * 50) + 1, // Random view count for demo
        favorite: false,
      };

      // Add to recent bookmarks
      setRecentBookmarks([newBookmark, ...recentBookmarks]);

      // Update folder bookmark count
      if (newBookmarkCollection) {
        setFolders(
          folders.map((folder) =>
            folder.name === newBookmarkCollection
              ? { ...folder, bookmarks: folder.bookmarks + 1 }
              : folder
          )
        );
      }

      // Clear form and close modal
      setNewBookmarkTitle("");
      setNewBookmarkUrl("");
      setNewBookmarkDescription("");
      setNewBookmarkCollection("");
      setShowBookmarkModal(false);

      // Show success feedback
      console.log(`Created new bookmark: ${newBookmark.title}`);
    } else {
      alert("Please fill in both title and URL fields");
    }
  };

  const toggleFavoriteFolder = (id) => {
    setFolders(
      folders.map((folder) =>
        folder.id === id ? { ...folder, favorite: !folder.favorite } : folder
      )
    );
  };

  const toggleFavoriteBookmark = (id) => {
    setRecentBookmarks(
      recentBookmarks.map((bookmark) =>
        bookmark.id === id
          ? { ...bookmark, favorite: !bookmark.favorite }
          : bookmark
      )
    );
  };

  const getIconForFolder = (iconType) => {
    switch (iconType) {
      case "code":
        return "💻";
      case "design":
        return "🎨";
      case "book":
        return "📚";
      default:
        return "📁";
    }
  };

  const handleFolderSelect = (folderName, index) => {
    const selectedFolderData = folders[index];
    setSelectedFolder(selectedFolderData);

    // Filter bookmarks that belong to this folder
    const folderBookmarks = recentBookmarks.filter(
      (bookmark) => bookmark.folder === selectedFolderData.name
    );
    setSelectedFolderBookmarks(folderBookmarks);
  };

  const deleteFolder = (folderId) => {
    if (window.confirm("Are you sure you want to delete this collection?")) {
      setFolders(folders.filter((folder) => folder.id !== folderId));
      // Clear selected folder if it was deleted
      if (selectedFolder && selectedFolder.id === folderId) {
        setSelectedFolder(null);
        setSelectedFolderBookmarks([]);
      }
    }
  };

  const deleteBookmark = (bookmarkId) => {
    if (window.confirm("Are you sure you want to delete this bookmark?")) {
      setRecentBookmarks(
        recentBookmarks.filter((bookmark) => bookmark.id !== bookmarkId)
      );
      // Update selected folder bookmarks if currently viewing that folder
      if (selectedFolder) {
        const updatedFolderBookmarks = selectedFolderBookmarks.filter(
          (bookmark) => bookmark.id !== bookmarkId
        );
        setSelectedFolderBookmarks(updatedFolderBookmarks);
      }
    }
  };

  const handleEditBookmark = (bookmark) => {
    setEditingBookmark(bookmark);
    setShowEditModal(true);
  };

  const saveEditedBookmark = (updatedBookmark) => {
    setRecentBookmarks(
      recentBookmarks.map((bookmark) =>
        bookmark.id === updatedBookmark.id ? updatedBookmark : bookmark
      )
    );
    // Update selected folder bookmarks if currently viewing that folder
    if (selectedFolder) {
      setSelectedFolderBookmarks(
        selectedFolderBookmarks.map((bookmark) =>
          bookmark.id === updatedBookmark.id ? updatedBookmark : bookmark
        )
      );
    }
    setShowEditModal(false);
    setEditingBookmark(null);
  };

  const getBookmarkCardColor = (index) => {
    return bookmarkCardColors[index % bookmarkCardColors.length];
  };

  const getRecentBookmarkColor = (index) => {
    const recentColors = [
      "bg-gradient-to-br from-rose-200 via-rose-100 to-pink-100 border-rose-300",
      "bg-gradient-to-br from-blue-200 via-blue-100 to-cyan-100 border-blue-300",
      "bg-gradient-to-br from-green-200 via-green-100 to-emerald-100 border-green-300",
      "bg-gradient-to-br from-yellow-200 via-yellow-100 to-amber-100 border-yellow-300",
      "bg-gradient-to-br from-purple-200 via-purple-100 to-violet-100 border-purple-300",
      "bg-gradient-to-br from-indigo-200 via-indigo-100 to-blue-100 border-indigo-300",
      "bg-gradient-to-br from-pink-200 via-pink-100 to-rose-100 border-pink-300",
      "bg-gradient-to-br from-teal-200 via-teal-100 to-cyan-100 border-teal-300",
      "bg-gradient-to-br from-orange-200 via-orange-100 to-red-100 border-orange-300",
    ];
    return recentColors[index % recentColors.length];
  };

  const filteredBookmarks = (() => {
    let bookmarks = recentBookmarks;

    // Apply search filter if there's a search term
    if (searchTerm && searchResults.length > 0) {
      bookmarks = searchResults;
    } else if (searchTerm && searchResults.length === 0) {
      // If searching but no results, return empty array
      bookmarks = [];
    }

    // Apply tab filter
    if (activeTab === "favorites") {
      return bookmarks.filter((bookmark) => bookmark.favorite);
    }

    return bookmarks;
  })();

  // Filter folders based on folder search term
  const filteredFolders = (() => {
    if (!folderSearchTerm.trim()) {
      return folders;
    }

    const lowercaseTerm = folderSearchTerm.toLowerCase();
    return folders.filter((folder) => {
      return (
        folder.name.toLowerCase().includes(lowercaseTerm) ||
        folder.description.toLowerCase().includes(lowercaseTerm)
      );
    });
  })();

  return (
    <>
      <div
        className=" flex  justify-center items-center w-screen "
        data-section="page2"
      >
        {/* Animated Background Elements */}

        <div className="">
          <div className="">
            <div className="">
              <h1 className="text-8xl lg:text-9xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-8 flex justify-center items-center">
                Your Bookmark Universe
              </h1>

              <p className="text-4xl lg:text-5xl text-blue-900 mx-auto flex justify-center items-center font-medium">
                Organize, discover, and access your favorite links with style
                and efficiency
              </p>
              <br />
            </div>
            {/* Search Bar with Advanced Features */}

            <br />
            {/* Stats Cards */}
            <div className=" w-screen  h-50 flex p-20 justify-around ">
              <div className="w-96  bg-gradient-to-r from-blue-600 via-blue-700 to-blue-900 text-white h-56 rounded-3xl p-8 shadow-gray-400 cursor-pointer shadow-2xl ">
                <h2 className="flex justify-center text-3xl font-bold mb-6">
                  Total Folders
                </h2>
                <div className="h-[60%]">
                  <p className="flex justify-center h-full items-center text-6xl font-bold">
                    {folders.length}
                  </p>
                </div>
              </div>
              <div className="w-96 bg-gradient-to-r from-green-700 via-green-800 to-green-900 text-white  h-56 rounded-3xl p-8 shadow-gray-400 cursor-pointer shadow-2xl">
                <h2 className="flex justify-center text-3xl font-bold mb-6">
                  Total Bookmarks
                </h2>
                <div className="h-[60%]">
                  <p className="flex justify-center h-full items-center text-6xl font-bold">
                    {recentBookmarks.length}
                  </p>
                </div>
              </div>
              <div className="w-96 bg-gradient-to-r from-orange-500 via-orange-700 to-pink-900 h-56 rounded-3xl p-8 col-start-auto  shadow-gray-400 cursor-pointer shadow-2xl text-white">
                <h2 className="flex justify-center text-3xl font-bold mb-6">
                  Favorites
                </h2>
                <div className="h-[60%]">
                  <p className="flex justify-center h-full items-center text-6xl font-bold">
                    {recentBookmarks.filter((b) => b.favorite).length}
                  </p>
                </div>
              </div>
            </div>

            <br />
            <br />

            {/* Folders Section */}
            <div className=" mb-12 md:mb-16 p-10">
              <div className="flex flex-col">
                <div className="flex justify-center ">
                  <h2 className=" text-5xl lg:text-6xl  text-blue-800 font-bold mb-8">
                    Bookmark Collections
                  </h2>
                </div>
                <div className="flex justify-center">
                  <button
                    onClick={() => setShowNewCollectionModal(true)}
                    className="btn56 text-2xl font-bold px-8 py-4"
                  >
                    <span>+ New Collection</span>
                  </button>
                </div>

                <br />
              </div>

              {/* create new folder  */}
              <div className="flex items-center justify-center bg-gray-50">
                <div className="group relative cursor-pointer transform hover:-translate-y-2 transition-all duration-300">
                  {!showAddFolder ? (
                    <button
                      onClick={() => setShowNewCollectionModal(true)}
                      className="w-72 h-72 border-3 border-dashed border-gray-400 rounded-full flex flex-col items-center justify-center hover:border-indigo-500 hover:bg-indigo-200/40 transition-all duration-300 group backdrop-blur-lg bg-indigo-100/70 shadow-2xl text-center px-4"
                    >
                      <div className="p-6 bg-indigo-200 rounded-full mb-6 group-hover:bg-indigo-300 transition-colors duration-300">
                        <span className="text-indigo-600 text-5xl font-bold">
                          +
                        </span>
                      </div>
                      <span className="text-gray-700 font-bold text-2xl leading-tight group-hover:text-indigo-700 transition-colors duration-300">
                        Create New <br /> Collection
                      </span>
                    </button>
                  ) : (
                    <div className="w-64 h-64 bg-gradient-to-br from-indigo-100/90 via-white/80 to-purple-100/80 backdrop-blur-xl border border-indigo-200/70 rounded-3xl p-6 shadow-2xl flex flex-col justify-between relative text-center animate-fadeIn">
                      {/* Close Button */}
                      <button
                        onClick={() => setShowAddFolder(false)}
                        className="absolute top-3 right-3 text-indigo-400 hover:text-indigo-600 transition-all duration-200 hover:scale-110"
                      >
                        <FaTimes className="text-lg" />
                      </button>

                      {/* Folder Icon + Title */}
                      <div className="text-center">
                        <div className="p-4 bg-gradient-to-br from-indigo-300 via-indigo-400 to-indigo-500 rounded-2xl mx-auto w-fit mb-3 shadow-lg ring-4 ring-indigo-200/50">
                          <FaFolder className="text-white text-2xl" />
                        </div>
                        <h3 className="font-bold text-indigo-900 text-base mb-1 tracking-wide">
                          New Collection
                        </h3>
                        <p className="text-indigo-600 text-xs font-medium opacity-80">
                          Organize your bookmarks
                        </p>
                      </div>

                      {/* Input */}
                      <input
                        type="text"
                        placeholder="Collection name..."
                        className="w-full p-2 text-center text-sm border border-indigo-200 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 bg-white/80 text-indigo-900 placeholder-indigo-400 font-medium shadow-inner transition-all duration-200"
                        value={newFolderName}
                        onChange={(e) => setNewFolderName(e.target.value)}
                        onKeyPress={(e) => e.key === "Enter" && addFolder()}
                        autoFocus
                      />

                      {/* Buttons */}
                      <div className="flex space-x-2 text-sm">
                        <button
                          onClick={addFolder}
                          className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-1.5 rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 font-semibold shadow-md hover:shadow-xl transform hover:-translate-y-0.5"
                        >
                          Create
                        </button>
                        <button
                          onClick={() => {
                            setShowAddFolder(false);
                            setNewFolderName("");
                          }}
                          className="flex-1 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 py-1.5 rounded-lg hover:from-gray-200 hover:to-gray-300 transition-all duration-300 font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
            <br />
            {/* Existing Folders */}
          </div>
          {/* AnimatedList Demo Section */}
          <div className="mb-12 md:mb-16 p-10">
            <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-200">
              <div className="flex flex-col">
                <div className="flex justify-center mb-8">
                  <h2 className="text-5xl lg:text-6xl text-blue-800 font-bold">
                    Quick Access Collections
                  </h2>
                </div>
                <br />
                <div className="mb-8 md:mb-12  flex justify-around items-center">
                  <input
                    type="text"
                    placeholder="Search folders, or collections..."
                    className="w-150 h-16  border-none outline-none px-14 py-8  bg-gray-300   rounded-3xl text-3xl font-medium"
                    value={folderSearchTerm}
                    onChange={(e) => setFolderSearchTerm(e.target.value)}
                  />
                </div>

                {/* Folder Search Results Indicator */}
                {folderSearchTerm && (
                  <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="text-xl">📁</div>
                        <div>
                          <h4 className="text-lg font-bold text-blue-800">
                            Search Results for "{folderSearchTerm}"
                          </h4>
                          <p className="text-blue-600">
                            {filteredFolders.length} collection
                            {filteredFolders.length !== 1 ? "s" : ""} found
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => setFolderSearchTerm("")}
                        className="text-blue-400 hover:text-red-500 transition-colors duration-200 p-2 rounded-full hover:bg-red-50"
                        title="Clear search"
                      >
                        <FaTimes size={16} />
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  {/* Custom Collection List with Delete Buttons */}
                  <div className="flex flex-col">
                    <h3 className="text-3xl lg:text-4xl font-bold text-gray-700 mb-8 text-center">
                      {folderSearchTerm
                        ? `Search Results (${filteredFolders.length})`
                        : "Select a Collection"}
                    </h3>
                    <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl p-8 max-h-96 overflow-y-auto border-2 border-gray-300">
                      <div className="space-y-6">
                        {filteredFolders.length > 0 ? (
                          filteredFolders.map((folder, index) => (
                            <motion.div
                              key={folder.id}
                              initial={{ scale: 0.9, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ duration: 0.2, delay: index * 0.1 }}
                              className={`bg-gradient-to-r ${
                                folder.color
                              } rounded-2xl p-6 shadow-2xl border-2 border-white/30 hover:shadow-3xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 relative overflow-hidden ${
                                selectedFolder &&
                                selectedFolder.id === folder.id
                                  ? "ring-4 ring-white ring-opacity-60 scale-105"
                                  : ""
                              }`}
                              onClick={() =>
                                handleFolderSelect(folder.name, index)
                              }
                            >
                              {/* Background Pattern */}
                              <div className="absolute inset-0 bg-white/10 backdrop-blur-3xl"></div>
                              <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-10 translate-x-10"></div>
                              <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-full translate-y-8 -translate-x-8"></div>

                              <div className="relative z-10 flex items-center justify-between">
                                <div className="flex items-center space-x-4 flex-1">
                                  <div className="flex-1 min-w-0">
                                    <h4 className="font-bold text-white truncate text-shadow-sm text-3xl mb-3">
                                      {folder.name}
                                    </h4>
                                    <p className="text-xl text-white/90 font-semibold">
                                      {folder.bookmarks} bookmarks
                                    </p>
                                    <p className="text-lg text-white/80 font-medium mt-2">
                                      {folder.description}
                                    </p>
                                  </div>
                                </div>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    deleteFolder(folder.id);
                                  }}
                                  className="p-5 rounded-xl text-white/80 hover:text-white hover:bg-red-500/30 transition-all duration-200 backdrop-blur-sm border border-white/20 hover:border-red-300/50 ml-4 text-2xl"
                                  title="Delete Collection"
                                >
                                  🗑️
                                </button>
                              </div>
                            </motion.div>
                          ))
                        ) : (
                          <div className="text-center py-8">
                            <div className="text-6xl mb-4">📁</div>
                            <h4 className="text-2xl font-bold text-gray-700 mb-2">
                              {folderSearchTerm
                                ? `No collections found for "${folderSearchTerm}"`
                                : "No collections available"}
                            </h4>
                            <p className="text-gray-600 mb-4">
                              {folderSearchTerm
                                ? "Try searching with different keywords"
                                : "Create your first collection to get started!"}
                            </p>
                            {folderSearchTerm && (
                              <button
                                onClick={() => setFolderSearchTerm("")}
                                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
                              >
                                Clear Search
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Display selected folder's bookmarks */}
                  <div className="flex flex-col">
                    <h3 className="text-3xl lg:text-4xl font-bold text-gray-700 mb-8 text-center">
                      {selectedFolder
                        ? `${selectedFolder.name} Bookmarks`
                        : "Collection Bookmarks"}
                    </h3>

                    {selectedFolder ? (
                      <div className="bg-gray-50 rounded-3xl p-8 min-h-[400px]">
                        {selectedFolderBookmarks.length > 0 ? (
                          <div className="space-y-6">
                            {selectedFolderBookmarks.map((bookmark, index) => (
                              <motion.div
                                key={bookmark.id}
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{
                                  duration: 0.2,
                                  delay: index * 0.1,
                                }}
                                className={`bg-gradient-to-br ${getBookmarkCardColor(
                                  index
                                )} rounded-2xl p-6 shadow-lg border-2 hover:shadow-xl transition-all duration-200 cursor-pointer transform hover:-translate-y-1`}
                                onClick={() =>
                                  window.open(bookmark.url, "_blank")
                                }
                              >
                                <div className="flex items-start justify-between">
                                  <div className="flex items-center space-x-4 flex-1">
                                    <div className="flex-1 min-w-0">
                                      <h4 className="font-bold text-gray-800 truncate text-2xl mb-3">
                                        {bookmark.title}
                                      </h4>
                                      <p className="text-lg text-gray-600 mt-3 line-clamp-2 font-medium">
                                        {bookmark.description}
                                      </p>
                                      <div className="flex items-center mt-4 text-base text-gray-500">
                                        <span className="mr-6 font-semibold">
                                          {bookmark.views} views
                                        </span>
                                        <span className="font-semibold">
                                          {bookmark.addedAt}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="flex items-start space-x-4 ml-4">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toggleFavoriteBookmark(bookmark.id);
                                      }}
                                      className={`p-5 rounded-xl transition-all duration-200 text-2xl ${
                                        bookmark.favorite
                                          ? "text-yellow-500 bg-yellow-100 border-2 border-yellow-300"
                                          : "text-gray-400 hover:text-yellow-500 hover:bg-yellow-50 border-2 border-gray-200 hover:border-yellow-300"
                                      }`}
                                      title="Toggle Favorite"
                                    >
                                      ★
                                    </button>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleEditBookmark(bookmark);
                                      }}
                                      className="p-5 rounded-xl text-blue-400 hover:text-blue-600 hover:bg-blue-50 border-2 border-gray-200 hover:border-blue-300 transition-all duration-200 text-2xl"
                                      title="Edit Bookmark"
                                    >
                                      ✏️
                                    </button>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        deleteBookmark(bookmark.id);
                                      }}
                                      className="p-5 rounded-xl text-red-400 hover:text-red-600 hover:bg-red-50 border-2 border-gray-200 hover:border-red-300 transition-all duration-200 text-2xl"
                                      title="Delete Bookmark"
                                    >
                                      🗑️
                                    </button>
                                  </div>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center h-full text-gray-500">
                            <div className="text-8xl mb-6">📁</div>
                            <p className="text-2xl font-bold mb-2">
                              No bookmarks found
                            </p>
                            <p className="text-lg font-medium">
                              This collection is empty
                            </p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="bg-gray-50 rounded-3xl p-8 min-h-[400px] flex flex-col items-center justify-center text-gray-500">
                        <div className="text-8xl mb-6">📂</div>
                        <p className="text-2xl font-bold mb-2">
                          Select a Collection
                        </p>
                        <p className="text-lg font-medium text-center">
                          Click on any collection from the left to view its
                          bookmarks
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Add Bookmark */}
          <div className="mt-8 p-20 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl border-3 border-dashed border-indigo-300 ">
            <div className="text-center">
              <div className="p-6 bg-white rounded-3xl mx-auto w-fit mb-6 shadow-xl">
                <div className="text-5xl">🔖</div>
              </div>
              <h3 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
                Add Your First Bookmark
              </h3>
              <p className="text-2xl lg:text-3xl text-gray-600 mb-10 max-w-md mx-auto font-medium">
                Save interesting links, articles, and resources to access them
                anytime, anywhere.
              </p>

              <button
                onClick={() => setShowBookmarkModal(true)}
                className="btn56 text-2xl font-bold px-8 py-4"
              >
                <span>+ Add Bookmark</span>
              </button>
            </div>
          </div>

          <br />
          <br />
          {/* Recent Bookmarks Section */}
          <div
            className="bg-white/60 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border-2 border-white/20"
            data-section="recent-bookmarks"
          >
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-6">
              <h2 className="text-5xl lg:text-6xl font-bold text-gray-800">
                Recent Bookmarks
              </h2>

              <div className="flex items-center space-x-4">
                <div className="flex bg-gray-100 p-1 rounded-lg">
                  <button
                    onClick={() => setActiveTab("all")}
                    className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                      activeTab === "all"
                        ? "bg-white text-indigo-600 shadow-sm"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  ></button>
                  <button
                    onClick={() => setActiveTab("favorites")}
                    className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
                      activeTab === "favorites"
                        ? "bg-white text-indigo-600 shadow-sm"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  ></button>
                </div>

                <div className="mb-8 md:mb-12  flex justify-around items-center">
                  <input
                    type="text"
                    placeholder="Search bookmarks..."
                    className="w-150 h-16  border-none outline-none px-14 py-8  bg-gray-300   rounded-3xl text-3xl font-medium"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <br />
              </div>
            </div>

            {/* Search Results Indicator */}
            {searchTerm && (
              <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-blue-200 mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">🔍</div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">
                        Search Results for "{searchTerm}"
                      </h3>
                      <p className="text-gray-600">
                        {filteredBookmarks.length} bookmark
                        {filteredBookmarks.length !== 1 ? "s" : ""} found
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSearchTerm("")}
                    className="text-gray-400 hover:text-red-500 transition-colors duration-200 p-2 rounded-full hover:bg-red-50"
                    title="Clear search"
                  >
                    <FaTimes size={20} />
                  </button>
                </div>
              </div>
            )}

            <br />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBookmarks.length > 0 ? (
                filteredBookmarks.map((bookmark, index) => (
                  <div
                    key={bookmark.id}
                    className={`group ${getRecentBookmarkColor(
                      index
                    )} backdrop-blur-lg rounded-3xl p-8 shadow-2xl border-2 hover:shadow-3xl hover:-translate-y-2 transition-all duration-300 cursor-pointer`}
                  >
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-gray-800 group-hover:text-indigo-600 transition-colors duration-200 truncate text-3xl mb-4">
                            {bookmark.title}
                          </h3>
                          <div className="flex items-center mt-3">
                            <span className="text-lg text-indigo-600 bg-white/70 px-4 py-3 rounded-full font-bold border-2 border-indigo-200">
                              {bookmark.folder}
                            </span>
                            <span className="text-base text-gray-600 ml-4 flex items-center font-bold">
                              <span className="mr-2 text-xl">🕐</span>
                              {bookmark.addedAt}
                            </span>
                          </div>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavoriteBookmark(bookmark.id);
                        }}
                        className={`p-5 rounded-xl transition-all duration-200 text-3xl ${
                          bookmark.favorite
                            ? "text-yellow-600 bg-yellow-200/80 border-2 border-yellow-400"
                            : "text-gray-400 bg-white/50 border-2 border-gray-300 opacity-0 group-hover:opacity-100 hover:text-yellow-600 hover:bg-yellow-100 hover:border-yellow-400"
                        }`}
                      >
                        ★
                      </button>
                    </div>

                    <p
                      className="text-gray-700 text-xl mb-8 overflow-hidden font-semibold leading-relaxed"
                      style={{
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                      }}
                    >
                      {bookmark.description}
                    </p>

                    <div className="flex items-center justify-between text-lg text-gray-600">
                      <div className="flex items-center space-x-8">
                        <div className="flex items-center space-x-3 bg-white/50 px-5 py-3 rounded-xl">
                          <span className="text-2xl">👁️</span>
                          <span className="font-bold">{bookmark.views}</span>
                        </div>
                        <a
                          href={bookmark.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-3 text-indigo-600 hover:text-indigo-800 bg-white/50 px-5 py-3 rounded-xl hover:bg-white/70 transition-all duration-200 font-bold"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span className="text-2xl">🌐</span>
                          <span>Visit</span>
                        </a>
                      </div>
                      <div className="flex space-x-4">
                        <button className="p-4 hover:text-red-600 transition-colors duration-200 bg-white/50 rounded-xl hover:bg-red-50 text-2xl">
                          ❤️
                        </button>
                        <button className="p-4 hover:text-blue-600 transition-colors duration-200 bg-white/50 rounded-xl hover:bg-blue-50 text-2xl">
                          🔗
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full flex flex-col items-center justify-center py-20">
                  <div className="text-8xl mb-6">🔍</div>
                  <h3 className="text-3xl font-bold text-gray-800 mb-4">
                    {searchTerm
                      ? `No bookmarks found for "${searchTerm}"`
                      : "No bookmarks available"}
                  </h3>
                  <p className="text-xl text-gray-600 mb-8 text-center max-w-md">
                    {searchTerm
                      ? "Try searching with different keywords or check your spelling"
                      : "Add your first bookmark to get started!"}
                  </p>
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm("")}
                      className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-xl font-medium transition-colors duration-200"
                    >
                      Clear Search
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* AnimatedList Demo for Recent Bookmarks */}
            <br />
            <br />
          </div>
        </div>
      </div>

      {/* New Collection Modal */}
      {showNewCollectionModal && (
        <div className="fixed inset-0 bg-gradient-to-br from-black/60 via-purple-900/20 to-blue-900/20 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-blue-200/50 backdrop-blur-sm">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 bg-clip-text text-transparent">
                Create New Collection
              </h3>
              <button
                onClick={() => {
                  setShowNewCollectionModal(false);
                  setNewFolderName("");
                }}
                className="text-gray-400 hover:text-red-500 transition-all duration-300 p-3 rounded-full hover:bg-red-50 transform hover:scale-110 text-2xl"
              >
                ✕
              </button>
            </div>
            <div className="space-y-6">
              <div className="text-center mb-8">
                <div className="relative p-6 bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 rounded-3xl mx-auto w-fit mb-6 shadow-lg transform hover:scale-105 transition-transform duration-300">
                  <div className="text-blue-600 text-6xl">📁</div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
                </div>
                <h4 className="text-2xl font-bold text-gray-800 mb-4">
                  Organize Your Digital Library
                </h4>
                <p className="text-blue-600 font-medium leading-relaxed text-lg">
                  Create a new collection to organize your bookmarks and keep
                  your favorite links easily accessible
                </p>
              </div>
              <div>
                <label className="flex items-center text-lg font-bold text-gray-700 mb-4">
                  <span className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3"></span>
                  Collection Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    className="w-full p-5 border-2 border-blue-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 bg-gradient-to-r from-white to-blue-50/50 text-gray-800 placeholder-gray-400 font-medium shadow-sm transition-all duration-300 hover:shadow-md text-lg"
                    placeholder="e.g., Web Development, Design Inspiration, Learning Resources..."
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        addFolder();
                        setShowNewCollectionModal(false);
                      }
                    }}
                    autoFocus
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-blue-500 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
              <div className="flex space-x-4 mt-8">
                <button
                  onClick={() => {
                    addFolder();
                    setShowNewCollectionModal(false);
                  }}
                  disabled={!newFolderName.trim()}
                  className="flex-1 bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 text-white py-5 px-8 rounded-2xl hover:from-blue-600 hover:via-purple-600 hover:to-indigo-700 disabled:from-gray-300 disabled:via-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300 font-bold shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none disabled:shadow-md flex items-center justify-center space-x-3 text-lg"
                >
                  <span className="text-2xl">📁</span>
                  <span>Create Collection</span>
                </button>
                <button
                  onClick={() => {
                    setShowNewCollectionModal(false);
                    setNewFolderName("");
                  }}
                  className="flex-1 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 py-5 px-8 rounded-2xl hover:from-gray-200 hover:to-gray-300 transition-all duration-300 font-bold shadow-lg hover:shadow-xl transform hover:scale-105 border border-gray-300 hover:border-gray-400 text-lg"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Bookmark Modal */}
      {showEditModal && editingBookmark && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">Edit Bookmark</h3>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setEditingBookmark(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <FaTimes />
              </button>
            </div>
            <div className="space-y-4">
              <div className="text-center mb-6">
                <div className="p-4 bg-blue-100 rounded-2xl mx-auto w-fit mb-4">
                  <FaEdit className="text-blue-600 text-3xl" />
                </div>
                <p className="text-gray-600">
                  Update your bookmark information
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={editingBookmark.title}
                  onChange={(e) =>
                    setEditingBookmark({
                      ...editingBookmark,
                      title: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL
                </label>
                <input
                  type="text"
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={editingBookmark.url}
                  onChange={(e) =>
                    setEditingBookmark({
                      ...editingBookmark,
                      url: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  rows={3}
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={editingBookmark.description}
                  onChange={(e) =>
                    setEditingBookmark({
                      ...editingBookmark,
                      description: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Collection
                </label>
                <select
                  className="w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={editingBookmark.folder}
                  onChange={(e) =>
                    setEditingBookmark({
                      ...editingBookmark,
                      folder: e.target.value,
                    })
                  }
                >
                  {folders.map((folder) => (
                    <option key={folder.id} value={folder.name}>
                      {folder.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => saveEditedBookmark(editingBookmark)}
                  className="flex-1 bg-blue-500 text-white py-3 rounded-xl hover:bg-blue-600 transition-colors duration-200 font-medium"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => {
                    setShowEditModal(false);
                    setEditingBookmark(null);
                  }}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl hover:bg-gray-300 transition-colors duration-200 font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bookmark Modal */}
      {showBookmarkModal && (
        <div className="fixed inset-0 bg-gradient-to-br from-black/60 via-indigo-900/20 to-purple-900/20 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-white via-indigo-50/50 to-purple-50/30 rounded-3xl p-6 md:p-8 w-full max-w-lg mx-4 shadow-2xl border border-indigo-200/50 backdrop-blur-sm max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6 md:mb-8">
              <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-700 bg-clip-text text-transparent">
                Add New Bookmark
              </h3>
              <button
                onClick={() => setShowBookmarkModal(false)}
                className="text-gray-400 hover:text-red-500 transition-all duration-300 p-3 rounded-full hover:bg-red-50 transform hover:scale-110 text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="text-center mb-6 md:mb-8">
              <div className="relative p-6 md:p-8 bg-gradient-to-br from-indigo-100 via-blue-100 to-purple-100 rounded-3xl mx-auto w-fit mb-6 md:mb-8 shadow-lg transform hover:scale-105 transition-transform duration-300">
                <div className="text-indigo-600 text-5xl md:text-6xl">🔖</div>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-green-400 to-blue-500 rounded-full animate-pulse"></div>
              </div>
              <h4 className="text-xl md:text-2xl font-bold text-gray-800 mb-3">
                Save Your Favorite Link
              </h4>
              <p className="text-indigo-600 font-medium leading-relaxed text-lg md:text-xl">
                Add a new bookmark to keep your favorite websites organized and
                easily accessible
              </p>
            </div>

            <div className="space-y-4 md:space-y-6">
              <div>
                <label className="flex items-center text-lg md:text-xl font-bold text-gray-700 mb-3 md:mb-4">
                  <span className="w-3 h-3 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full mr-3"></span>
                  Title
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={newBookmarkTitle}
                    onChange={(e) => setNewBookmarkTitle(e.target.value)}
                    className="w-full p-4 md:p-5 border-2 border-indigo-200 rounded-xl md:rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 bg-gradient-to-r from-white to-indigo-50/50 text-gray-800 placeholder-gray-400 font-medium shadow-sm transition-all duration-300 hover:shadow-md text-lg md:text-xl"
                    placeholder="Enter a descriptive title for your bookmark..."
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        addBookmark();
                      }
                    }}
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>

              <div>
                <label className="flex items-center text-lg font-bold text-gray-700 mb-4">
                  <span className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3"></span>
                  URL
                </label>
                <div className="relative">
                  <input
                    type="url"
                    value={newBookmarkUrl}
                    onChange={(e) => setNewBookmarkUrl(e.target.value)}
                    className="w-full p-4 md:p-5 border-2 border-indigo-200 rounded-xl md:rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 bg-gradient-to-r from-white to-indigo-50/50 text-gray-800 placeholder-gray-400 font-medium shadow-sm transition-all duration-300 hover:shadow-md pl-12 md:pl-14 text-lg md:text-xl"
                    placeholder="https://example.com"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        addBookmark();
                      }
                    }}
                  />
                  <span className="absolute left-5 top-1/2 transform -translate-y-1/2 text-indigo-400 text-xl">
                    🌐
                  </span>
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-blue-500 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>

              <div>
                <label className="flex items-center text-lg font-bold text-gray-700 mb-4">
                  <span className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3"></span>
                  Collection
                </label>
                <div className="relative">
                  <select
                    value={newBookmarkCollection}
                    onChange={(e) => setNewBookmarkCollection(e.target.value)}
                    className="w-full p-4 md:p-5 border-2 border-indigo-200 rounded-xl md:rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 bg-gradient-to-r from-white to-indigo-50/50 text-gray-800 font-medium shadow-sm transition-all duration-300 hover:shadow-md appearance-none pl-12 md:pl-14 cursor-pointer text-lg md:text-xl"
                  >
                    <option value="">Select a collection</option>
                    <option value="General">General</option>
                    {folders.map((folder) => (
                      <option key={folder.id} value={folder.name}>
                        {folder.name}
                      </option>
                    ))}
                  </select>
                  <span className="absolute left-5 top-1/2 transform -translate-y-1/2 text-indigo-400 pointer-events-none text-xl">
                    📁
                  </span>
                  <div className="absolute right-5 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <span className="text-indigo-400 text-xl">▼</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="flex items-center text-lg font-bold text-gray-700 mb-4">
                  <span className="w-3 h-3 bg-gradient-to-r from-pink-500 to-orange-500 rounded-full mr-3"></span>
                  Description
                  <span className="text-sm text-gray-500 ml-3">(optional)</span>
                </label>
                <div className="relative">
                  <textarea
                    rows={4}
                    value={newBookmarkDescription}
                    onChange={(e) => setNewBookmarkDescription(e.target.value)}
                    className="w-full p-4 md:p-5 border-2 border-indigo-200 rounded-xl md:rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 bg-gradient-to-r from-white to-indigo-50/50 text-gray-800 placeholder-gray-400 font-medium shadow-sm transition-all duration-300 hover:shadow-md resize-none text-lg md:text-xl"
                    placeholder="Add a description to help you remember what this bookmark is about..."
                  ></textarea>
                  <div className="absolute right-4 top-4">
                    <div className="w-3 h-3 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>

              <button
                onClick={addBookmark}
                className="w-full bg-gradient-to-r from-indigo-500 via-blue-500 to-purple-600 text-white py-4 md:py-5 px-6 md:px-8 rounded-xl md:rounded-2xl hover:from-indigo-600 hover:via-blue-600 hover:to-purple-700 transition-all duration-300 font-bold shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center space-x-3 md:space-x-4 text-xl md:text-2xl"
              >
                <span className="text-2xl">🔖</span>
                <span>Add Bookmark</span>
                <div className="w-3 h-3 bg-white/50 rounded-full animate-pulse"></div>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Page2;
