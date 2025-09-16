import React from 'react';

const StickyButton = ({ onButtonClick }) => {
  return (
    <button 
      onClick={onButtonClick}
      className="fixed bottom-4 right-4 border-1 border-amber-800 bg-white text-[#f1613a] font-bold py-1.5 px-3 rounded-full shadow-lg hover:bg-gray-100 transition-colors z-50 focus:outline-none"
    >
      Get in Touch
    </button>
  );
};

export default StickyButton;