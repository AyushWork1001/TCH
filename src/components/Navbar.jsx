import React, { useState } from 'react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="fixed top-0 w-full bg-white text-[#f1613a] shadow-lg z-50">
      <div className="container mx-auto px-4 py-1 md:py-1 flex justify-between items-center">
        {/* Logo for Desktop and Mobile (when menu is closed) */}
        <div className="flex-shrink-0">
          <a href="/">
            <img src="b-logo.png" alt="TCH! Logo" className="h-15 md:h-19" />
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex space-x-8 items-center">
          <a href="#" className="text-xl  font-semibold  hover:text-orange-500 transition duration-300">Home</a>
          <a href="#about" className="text-xl  font-semibold hover:text-orange-500 transition duration-300">About</a>
          <a href="#services" className="text-xl  font-semibold  hover:text-orange-500 transition duration-300">Services</a>
          <a href="#client" className="text-xl  font-semibold hover:text-orange-500 transition duration-300">Clients</a>
          <a href="#contact" className="text-xl   font-semibold hover:text-orange-500 transition duration-300">Contact</a>
        </div>

        {/* Mobile menu button (Hamburger icon) - Only visible when menu is closed */}
        {!menuOpen && (
          <div className="md:hidden">
            <button onClick={toggleMenu} className="focus:outline-none">
              <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 bg-[#f1613a] z-40 flex flex-col items-center justify-center space-y-8">
          {/* Close button (X icon) inside the overlay */}
          <button onClick={toggleMenu} className="absolute top-4 right-4 focus:outline-none p-2">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <a href="#" className="text-2xl font-semibold text-white transition duration-300" onClick={toggleMenu}>Home</a>
          <a href="#about" className="text-2xl font-semibold text-white transition duration-300" onClick={toggleMenu}>About</a>
          <a href="#services" className="text-2xl font-semibold text-white transition duration-300" onClick={toggleMenu}>Services</a>
          <a href="#client" className="text-2xl font-semibold text-white transition duration-300" onClick={toggleMenu}>Clients</a>
          <a href="#contact" className="text-2xl font-semibold text-white transition duration-300" onClick={toggleMenu}>Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;