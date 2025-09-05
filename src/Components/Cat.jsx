import React from 'react'

const Cat = () => {
  return (
    <div>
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
    </div>
  )
}

export default Cat