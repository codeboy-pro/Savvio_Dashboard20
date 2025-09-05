import React from 'react'

import {
  FaBookmark,
  FaLink,
  FaFolderOpen,
  FaBolt,
  FaGlobe,
  FaShieldAlt,
} from "react-icons/fa";
import Eyes from './Eyes';
const Main_content = () => {
  return (
   <div className="flex justify-around items-center h-[calc(100vh-200px)]">
        {/* Left side - Savvio Introduction Card */}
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

        

      {/* cat  */}
          <div className="flex-shrink-0 flex justify-center items-center">
            {/* Cat Eyes with light background and blur effect */}
            <div className="relative">
              {/* Background blur effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 rounded-full blur-sm scale-110 opacity-80"></div>
              {/* Shadow layer */}
              <div className="absolute inset-0 bg-black opacity-10 rounded-full blur-xl transform translate-y-4 scale-105"></div>
              {/* Main container with light background */}
              <div className="relative z-10   bg-gradient-to-b from-white via-gray-100  to-gray-600  p-6 rounded-full shadow-2xl border border-white/20">
                <div>
                  {" "}
                  <Eyes className="w-96 h-96 rounded-full"/>
                </div>
              </div>
              {/* 254,246,233,1 */}
            </div>
          </div>


     {/* Right side - Features & Benefits Card */}
          <div className="flex flex-col justify-center items-center h-screen w-[30%] space-y-8">
            <div className="bg-gradient-to-br from-emerald-800 to-teal-600 p-8 rounded-3xl shadow-[0_20px_50px_rgba(16,185,129,0.5)] transform hover:scale-105 transition-all duration-300 w-full hover:shadow-[0_25px_60px_rgba(16,185,129,0.6)]">
              <div className="text-center text-white">
                <h1 className="text-5xl font-black mb-2">NEVER</h1>
                <h1 className="text-5xl font-black mb-4">LOSE</h1>
                <h2 className="text-3xl font-bold opacity-90">
                  Your Links Again
                </h2>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-[0_15px_35px_rgba(0,0,0,0.1)] w-full border border-gray-100 hover:shadow-[0_20px_45px_rgba(0,0,0,0.15)] transition-all duration-300">
              <div className="space-y-6 text-center">
                <div className="text-2xl font-bold text-emerald-800 hover:text-emerald-900 transition-colors duration-300 cursor-pointer flex items-center justify-center space-x-3 p-4 rounded-xl hover:bg-emerald-50">
                  <FaBolt className="text-3xl" />
                  <span>Instant Access</span>
                </div>
                <div className="text-2xl font-bold text-teal-800 hover:text-teal-900 transition-colors duration-300 cursor-pointer flex items-center justify-center space-x-3 p-4 rounded-xl hover:bg-teal-50 ">
                  <FaGlobe className="text-3xl" />
                  <span>From Anywhere</span>
                </div>
                <div className="text-2xl font-bold text-cyan-800 hover:text-cyan-900 transition-colors duration-300 cursor-pointer flex items-center justify-center space-x-3 p-4 rounded-xl hover:bg-cyan-50">
                  <FaShieldAlt className="text-3xl" />
                  <span>Secure Storage</span>
                </div>
              </div>
            </div>
          </div>
        
        </div>


  )
}

export default Main_content