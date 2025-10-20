import React, { useState } from 'react';
import SvgStringLights from './components/SvgStringLights';
import ProductCard from './components/ProductCard';
import { THEMES, CARDS } from './components/ThemeData';

const App = () => {
  const [themeIndex, setThemeIndex] = useState(0);
  const currentTheme = THEMES[themeIndex];

  const toggleTheme = () => setThemeIndex((prev) => (prev + 1) % THEMES.length);

  return (
    <div
      className={`min-h-screen p-4 flex flex-col items-center transition-all duration-700 ease-in-out ${currentTheme.bgFrom} ${currentTheme.bgTo} bg-gradient-to-br`}
      style={{ fontFamily: 'Inter, sans-serif', overflowX: 'hidden' }}
    >
    
      <SvgStringLights />

      {/* Header */}
      <header className="w-full max-w-5xl z-30 p-4 sm:p-6 flex flex-col sm:flex-row justify-between items-center mt-32 sm:mt-40 gap-4">
        <div className="text-2xl sm:text-3xl font-bold text-white/90 text-center sm:text-left">
          Blinkit Diwali Store
        </div>
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-yellow-400 text-gray-800 flex items-center justify-center font-bold text-sm sm:text-base">
            ₹0
          </div>
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-700 border-2 border-white/50"></div>
        </div>
      </header>

      {/* Search Bar */}
      <div className="w-full max-w-5xl z-30 mb-8 px-4">
        <div className="bg-white/90 rounded-full p-2 sm:p-3 flex items-center shadow-lg">
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            ></path>
          </svg>
          <input
            type="text"
            placeholder={`Search "Diwali essentials" (${currentTheme.name} theme)`}
            className="flex-grow bg-transparent focus:outline-none text-gray-700 placeholder-gray-400 text-sm sm:text-base"
          />
        </div>
      </div>

      {/* Main Section */}
      <main className="w-full max-w-5xl z-30 flex flex-col items-center">
        {/* Title + Theme Button */}
        <div className="w-full flex flex-col sm:flex-row justify-between items-center mb-8 p-4 bg-black/30 rounded-xl shadow-xl gap-4">
          <div className="flex flex-col text-center sm:text-left">
            <h2
              className={`text-3xl sm:text-4xl font-extrabold ${currentTheme.text} transition-colors duration-700`}
            >
              Celebrate Diwali
            </h2>
            <p className="text-sm font-medium text-white/70 mt-1">
              Current Theme: <strong>{currentTheme.name}</strong>
            </p>
          </div>

          <button
            onClick={toggleTheme}
            className="px-5 sm:px-6 py-2 sm:py-3 rounded-full font-bold shadow-2xl transition-all duration-300 transform active:scale-95 border-2 border-white/50 bg-yellow-400 text-gray-900 hover:bg-yellow-500"
          >
            Change Theme
          </button>
        </div>

        {/* Cards Grid */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 pb-16">
          {CARDS.map((card, index) => (
            <ProductCard
              key={index}
              title={card.title}
              icon={card.icon}
              cardBg={currentTheme.cardBg}
              text={currentTheme.text}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default App;
