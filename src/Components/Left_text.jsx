import React from 'react'

import {
  FaBookmark,
  FaLink,
  FaFolderOpen,
  FaBolt,
  FaGlobe,
  FaShieldAlt,
} from "react-icons/fa";
const Left_text = () => {
  return (
    <div>

          <div className="flex flex-col justify-center items-center h-screen w-[30%] space-y-8">
                  <div className="bg-gradient-to-br from-blue-800 to-purple-600 p-8 rounded-3xl shadow-[0_20px_50px_rgba(59,130,246,0.5)] transform hover:scale-105 transition-all duration-300 w-full hover:shadow-[0_25px_60px_rgba(59,130,246,0.6)]">
                    <div className="text-center text-white">
                      <h1 className="text-6xl font-black mb-4">SAVVIO</h1>
                      <h2 className="text-3xl font-bold mb-6 opacity-90">
                        Save Your World
                      </h2>
                      <p className="text-xl font-semibold opacity-80">
                        Bookmarks • Links • Organized
                      </p>
                    </div>
                  </div>
      
                  <div className="bg-white p-6 rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.1)] w-full border border-gray-100 hover:shadow-[0_20px_45px_rgba(0,0,0,0.15)] transition-all duration-300">
                    <div className="space-y-6 text-center shadow-lg">
                      <div className="text-2xl font-bold text-blue-700 hover:text-blue-900 transition-colors duration-300 cursor-pointer flex items-center justify-center space-x-3 p-4 rounded-xl hover:bg-blue-50">
                        <FaBookmark className="text-3xl" />
                        <span>Save Bookmarks</span>
                      </div>
                      <div className="text-2xl font-bold text-blue-700 hover:text-blue-900 transition-colors duration-300 cursor-pointer flex items-center justify-center space-x-3 p-4 rounded-xl hover:bg-purple-50">
                        <FaLink className="text-3xl" />
                        <span>Store Links</span>
                      </div>
                      <div className="text-2xl font-bold text-blue-700 hover:text-blue-900 transition-colors duration-300 cursor-pointer flex items-center justify-center space-x-3 p-4 rounded-xl hover:bg-indigo-50">
                        <FaFolderOpen className="text-3xl" />
                        <span>Organize Everything</span>
                      </div>
                    </div>
                  </div>
                </div>
    </div>
  )
}

export default Left_text