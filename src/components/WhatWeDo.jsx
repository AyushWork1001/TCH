import React from 'react';

const WhatWeDo = () => {
  return (
    <section id='services' className=" bg-white text-gray-800 py-16 md:py-24">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Top Section - Heading and Description */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-16">
          {/* Left: Main Heading */}
          <div className="w-full md:w-3/5 mb-8 md:mb-0 md:pr-8 text-center md:text-left">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              WHAT WE DO?
            </h2>
          </div>

          {/* Right: Description */}
          <div className="w-full md:w-2/3 md:pl-8">
            <p className="text-md md:text-xl leading-relaxed text-justify md:text-left">
              We partner with your company and enhance your Brand Presence and Credibility on print & Web. 
              With our digital proficiency in multiple domains we can rest assure your brand reaching out to 
              the right customers.
            </p>
          </div>
        </div>

        {/* Bottom Section - Two Content Boxes */}
        <div className="flex flex-col md:flex-row w-full mt-10">
          
          {/* Left Box - Branding and IT */}
          <div className="w-full md:w-1/2 bg-[#474747] text-white p-8 md:p-12 flex flex-col justify-start relative">
            <h3 className="text-2xl md:text-3xl font-extrabold mb-4 uppercase text-[#f1613a]">
              BRANDING
            </h3>
            <ul className="list-disc pl-5 text-md md:text-xl leading-relaxed space-y-2 mb-6">
              <li>Logo & Business Stationery Design</li>
              <li>Corporate Kit Design</li>
              <li>Packaging Kit</li>
              <li>Offline Marketing Tools Design</li>
            </ul>

            <h3 className="text-2xl md:text-3xl font-extrabold mb-4 uppercase text-[#f1613a] mt-8">
              INFORMATION TECHNOLOGY
            </h3>
            <ul className="list-disc pl-5 text-md md:text-xl leading-relaxed space-y-2">
              <li>Website Designing</li>
              <li>Website Development</li>
              <li>Website Revamping</li>
              <li>Application Development</li>
            </ul>

            {/* Orange bar at the bottom */}
            <div className="hidden md:block absolute bottom-0 left-0 w-full h-4 bg-[#f1613a]"></div>
          </div>

          {/* Right Box - Digital Marketing and Events */}
          <div className="w-full md:w-1/2 bg-[#f1613a] text-white p-8 md:p-12 flex flex-col justify-start relative mt-10 md:mt-0">
            <h3 className="text-2xl md:text-3xl font-extrabold mb-4 uppercase text-white">
              DIGITAL MARKETING
            </h3>
            <ul className="list-disc pl-5 text-md md:text-xl leading-relaxed space-y-2 mb-6">
              <li>Search Engine Optimization (SEO)</li>
              <li>Search Engine Marketing (SEM)</li>
              <li>Social Media Management</li>
              <li>YouTube Optimisation/Marketing</li>
            </ul>

            <h3 className="text-2xl md:text-3xl font-extrabold mb-4 uppercase text-white mt-8">
              EVENTS & FILMS
            </h3>
            <ul className="list-disc pl-5 text-md md:text-xl leading-relaxed space-y-2">
              <li>Event Planning & Management</li>
              <li>BTL Exhibitions</li>
              <li>Films & Talent</li>
              <li>YouTube Optimisation/Marketing</li>
            </ul>

            {/* Dark gray bar at the bottom */}
            <div className="hidden md:block absolute bottom-0 left-0 w-full h-4 bg-[#474747]"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;
