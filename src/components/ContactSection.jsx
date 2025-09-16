import React from 'react';

const ContactSection = () => {
  return (
    <div id='contact' className="">
      {/* Top Section: Logo and Phone */}
      <div className="bg-[#f1613a] p-6 md:p-10 flex flex-col md:flex-row items-center justify-between text-white">
        
        {/* TCH! Think Creative Hub Logo (now a single image) */}
        <div className="flex items-center mb-6 md:mb-0 md:mr-8 z-10">
          <img src="/big-w-logo.png" alt="TCH! Think Creative Hub Logo" className="h-23 md:h-24 lg:h-78" />
        </div>

        {/* Phone Icon */}
        <div className="relative z-10">
          <img src="/phone.png" alt="Ringing Phone" className="h-24 md:h-36 lg:h-78" />
        </div>
      </div>

      {/* Middle Section: THANK YOU */}
      <div className="bg-[#474747] p-6 md:p-10 flex justify-center items-center text-white">
        <h2 className="text-4xl md:text-7xl font-extrabold tracking-wide uppercase">THANK YOU</h2>
      </div>

      {/* Bottom Section: Contact Info */}
      <div className="bg-white p-6 md:p-10 text-center">
        <h2 className="text-3xl md:text-5xl font-normal mb-4 text-black">Talk to us</h2>
        <p className="text-2xl md:text-5xl font-extrabold mb-8 text-black">9819199916 / 9987006899</p>
        
        {/* Contact Links */}
        <div className="flex flex-wrap justify-center items-center text-lg md:text-xl font-medium">
          <a href="https://www.tch.digital" target="_blank" rel="noopener noreferrer" className="mx-2 md:mx-4 py-1 text-[#f1613a] hover:underline">
            www.tch.digital
          </a>
          <span className="text-gray-400">|</span>
          <a href="mailto:info@tch.digital" className="mx-2 md:mx-4 py-1 text-[#f1613a] hover:underline">
            info@tch.digital
          </a>
          <span className="text-gray-400">|</span>
          <a href="https://www.instagram.com/thinkcreativehub" target="_blank" rel="noopener noreferrer" className="mx-2 md:mx-4 py-1 text-[#f1613a] hover:underline">
            <i className="fab fa-instagram mr-1"></i>thinkcreativehub
          </a>
          <span className="text-gray-400">|</span>
          <a href="https://www.instagram.com/thinkcreativehub9" target="_blank" rel="noopener noreferrer" className="mx-2 md:mx-4 py-1 text-[#f1613a] hover:underline">
            <i className="fab fa-instagram mr-1"></i>thinkcreativehub9
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;