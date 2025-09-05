import React from "react";
import Header from "./Components/Header";
import Dashboard_text from "./Components/Dashboard_text";

import { GoArrowDown } from "react-icons/go";
import Main_content from "./Components/Main_content";
import Page2 from "./Components/Page2";
import { SearchProvider } from "./Components/SearchContext";
import TextType from "./Components/TextType";

const App = () => {
  const scrollToBookmarkUniverse = () => {
    const page2Element = document.getElementById("bookmark-universe");
    if (page2Element) {
      page2Element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };
  return (
    <SearchProvider>
      <div>
        <div className="px-8 bg-[linear-gradient(45deg,rgba(142,197,252,1)_0%,rgba(141,211,255,1)_25%,rgba(161,216,255,1)_50%,rgba(193,210,255,1)_75%,rgba(224,195,255,1)_100%)] w-full h-screen">
          <Header />
          {/* Dashboard Heading at top */}
          <Dashboard_text />
          <TextType
            text={[
              "Hey, I’m Savvio Cat – your curious digital buddy!",
              
              "I guard your bookmarks like shiny treasures ",
"No more chaos – I purr things into perfect order ",

              "Every link you save becomes part of my secret library ",

              "Scroll down , Adventures await below ",

              "Organize today, rule tomorrow – that’s the way of savvio",
            ]}
            textColors={["#ff6b6b", " 	#", "#45b7d1", "#96ceb4", "#222"]}
            typingSpeed={65}
            pauseDuration={1500}
            showCursor={true}
            cursorCharacter="|"
          />
          {/* Main content area */}
          <Main_content />
          <div className=" flex justify-center items-center">
            <div
              className="d_arr cursor-pointer hover:scale-110 transition-transform duration-300"
              onClick={scrollToBookmarkUniverse}
            >
              <GoArrowDown />
            </div>
          </div>
          <br />
          <br />
        </div>
        <br />
        <br />
        {/* page 2  */}
        <div id="bookmark-universe" className="w-full h-screen">
          <Page2 />
        </div>
      </div>
    </SearchProvider>
  );
};

export default App;
