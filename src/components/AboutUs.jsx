import React from 'react';

const AboutUs = () => {
  return (
    <section id='about' className=" relative">
      {/* Background container that fills the entire viewport */}
      <div className="absolute inset-0 flex flex-col md:flex-row">
        {/* Left Background - White */}
        <div className="w-full md:w-1/2 bg-white h-[64%] md:h-full"></div>
        {/* Right Background - Orange */}
        <div className="w-full md:w-1/2 bg-[#f1613a] h-1/2 md:h-full"></div>
      </div>

      {/* Top and Bottom Horizontal Bars - PC Only */}
      <div className="hidden md:block absolute top-0 left-0 w-full h-7">
        <div className="flex w-full h-full">
          {/* Half Gray Bar */}
          <div className="w-1/2 bg-[#474747]"></div>
          {/* Half White Bar */}
          <div className="w-1/2 bg-white"></div>
        </div>
      </div>

      <div className="hidden md:block absolute bottom-0 left-0 w-full h-7">
        <div className="flex w-full h-full">
          {/* Half Orange Bar */}
          <div className="w-1/2 bg-[#f1613a]"></div>
          {/* Half Gray Bar */}
          <div className="w-1/2 bg-[#474747]"></div>
        </div>
      </div>

      {/* Content container with fixed width and centered on PC, full-width on mobile */}
      <div className="relative md:min-h-screen flex items-center justify-center py-10 md:p-16">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-col md:flex-row -mx-4">
            
            {/* Left Column Content - White Section */}
            <div className="w-full md:w-1/2 text-gray-800 px-4 md:px-5 md:pr-14 relative pb-10 md:pb-0">
              <div className="mb-5 md:mb-10 text-center md:text-left">
                <h2 className="relative inline-block text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-2">
                  WHAT WE <br /> STAND FOR
                  <span className="absolute left-0 bottom-0 w-full h-1 md:h-2 bg-[#f1613a]"></span>
                </h2>
              </div>
              
              <p className="text-lg md:text-xl leading-relaxed text-justify mb-6 pr-4 md:pr-0">
                We are a Bunch of Enthusiastic Print & Digital Heads, Business Brains, Creative thinkers, Website Designers, Developers and Advertising Experts and Event Management who have been on both sides of the digital space.
              </p>
              
              <ul className="list-disc list-inside text-lg md:text-xl leading-relaxed text-justify space-y-2 pr-4 md:pr-0">
                <li>We have been Top Agency Experts as well as</li>
                <li>We have worked on the Client's Side.</li>
              </ul>
            </div>
            
            {/* Right Column Content - Orange Section */}
            <div className="w-full md:w-1/2 md:pt-10 flex flex-col justify-center pt-10 text-white px-4 md:px-5 relative md:pl-14">
              <div className="mb-5 md:mb-10 text-center md:text-left">
                <h2 className="relative inline-block text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-2">
                  ABOUT US
                  <span className="absolute left-0 bottom-0 w-full h-1 md:h-2 bg-white"></span>
                </h2>
              </div>
              
              <p className="text-lg md:text-xl leading-relaxed text-justify">
                Think Creative Hub is the next-generation creative digital advertising agency that aspires to always make an impact in the digital space. We are group of passionate young individuals that want to act as a catalyst for further development of the digital space. Our dream is to provide the most robust marketing strategies for our clients!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;