import React, { useEffect, useState } from "react";

function Eyes() {
  const [pupilPosition, setPupilPosition] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Get the eye container element to calculate relative position
      const eyeContainer = document.querySelector(".eyes");
      if (!eyeContainer) return;

      const rect = eyeContainer.getBoundingClientRect();
      const eyeCenterX = rect.left + rect.width / 2;
      const eyeCenterY = rect.top + rect.height / 2;

      // Calculate mouse position relative to eye center
      const deltaX = e.clientX - eyeCenterX;
      const deltaY = e.clientY - eyeCenterY;

      // Limit the pupil movement within the iris (constrain to a circle)
      const maxDistance = 7.5; // Maximum distance pupil can move from center (reduced to half)
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      if (distance <= maxDistance) {
        setPupilPosition({ x: deltaX, y: deltaY });
      } else {
        // If mouse is too far, keep pupil at the edge of the iris
        const angle = Math.atan2(deltaY, deltaX);
        setPupilPosition({
          x: Math.cos(angle) * maxDistance,
          y: Math.sin(angle) * maxDistance,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Blinking effect
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 3000 + Math.random() * 2000); // Random blink between 3-5 seconds

    // Cleanup function
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(blinkInterval);
    };
  }, []);

  return (
    <div className="eyes w-full h-auto flex items-center justify-center py-8">
      {/* Cat with Eye Overlay */}
      <div className="relative">
        {/* Cat Image */}
        <img
          src="/cat.png"
          alt="Animated Cat"
          className="w-80 h-auto relative z-10"
        />

        {/* Eye Tracking Overlays */}
        {/* Left Eye Overlay */}
        <div className="absolute top-[32%] left-[35%] w-10 h-10 z-20 pointer-events-none">
          {/* Eyelid for blinking */}
          <div
            className={`absolute inset-0 bg-gray-800 transition-all duration-150 ease-out z-30 ${
              isBlinking ? "scale-y-100" : "scale-y-0"
            }`}
            style={{
              transformOrigin: "top",
              borderRadius: "50%",
            }}
          />

          {/* White eye background */}
       
          <div className="w-full h-full rounded-full bg-white relative overflow-hidden shadow-lg border-2 border-gray-300">
            {/* Golden iris background */}
            <div className="w-full h-full rounded-full bg-gradient-to-br from-yellow-300 via-yellow-400 to-amber-500 relative">
              {/* Black pupil that follows mouse */}
              <div
                className="absolute w-4 h-4 bg-black rounded-full transition-all duration-100 ease-out"
                style={{
                  left: "50%",
                  top: "50%",
                  transform: `translate(calc(-40% + ${pupilPosition.x}px), calc(-40% + ${pupilPosition.y}px))`,
                }}
              >
                {/* White highlight */}
                <div className="absolute top-[10%] left-[15%] w-[25%] h-[25%] bg-white rounded-full opacity-90"></div>
              </div>
            </div>
          </div>
      
        </div>

        {/* Right Eye Overlay */}
        <div className="absolute top-[32%] left-[65%] w-10 h-10 z-20 pointer-events-none">
          {/* Eyelid for blinking */}
          <div
            className={`absolute inset-0 bg-gray-800 transition-all duration-150 ease-out z-30 ${
              isBlinking ? "scale-y-100" : "scale-y-0"
            }`}
            style={{
              transformOrigin: "top",
              borderRadius: "50%",
            }}
          />

          {/* White eye background */}
          <div className="w-full h-full rounded-full bg-white relative overflow-hidden shadow-lg border-2 border-gray-300">
            {/* Golden iris background */}
            <div className="w-full h-full rounded-full bg-gradient-to-br from-yellow-300 via-yellow-400 to-amber-500 relative">
              {/* Black pupil that follows mouse */}
              <div
                className="absolute w-4 h-4 bg-black rounded-full transition-all duration-100 ease-out"
                style={{
                  left: "50%",
                  top: "50%",
                  transform: `translate(calc(-50% + ${pupilPosition.x}px), calc(-50% + ${pupilPosition.y}px))`,
                }}
              >
                {/* White highlight */}
                <div className="absolute top-[10%] left-[15%] w-[25%] h-[25%] bg-white rounded-full opacity-90"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Eye glow effects */}
        <div className="absolute top-[32%] left-[35%] w-10 h-10 z-15 pointer-events-none">
          <div className="w-full h-full rounded-full bg-yellow-400/20 blur-lg animate-pulse"></div>
        </div>
        <div className="absolute top-[32%] left-[65%] w-10 h-10 z-15 pointer-events-none">
          <div className="w-full h-full rounded-full bg-yellow-400/20 blur-lg animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}

export default Eyes;
