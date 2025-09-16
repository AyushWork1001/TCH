import React from 'react';

const AccuracySection = () => {
  return (
    <section className=" bg-white text-gray-800 py-16 md:py-24">
      <div className="container mx-auto px-6 max-w-6xl">
        
        {/* Top Section - Heading and Description */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-16">
          {/* Left: Main Heading */}
          <div className="md:w-3/5 mb-8 md:mb-0 pr-0 ">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              SERVING ACCURACY <br /> WITH <span className="bg-[#474747] text-white px-2">CONSISTENCY</span>
            </h2>
          </div>
          {/* Right: Description */}
          <div className="md:w-2/5 pl-0 md:pl-8">
            <p className="text-lg md:text-xl leading-relaxed text-left">
              Our dynamic team works in tandem to consistently provide accurate solutions for your brand.
            </p>
          </div>
        </div>

        {/* Bottom Section - Two Statistic Boxes */}
        <div className="flex flex-col md:flex-row w-full mt-10">
          {/* Left Box - Clients */}
          <div className="w-full md:w-1/2 bg-[#474747] text-white p-8 md:p-12 flex flex-col justify-start relative">
            <h3 className="text-6xl md:text-7xl lg:text-8xl font-extrabold mb-4">
              100+
            </h3>
            <span className="relative inline-block w-fit  text-2xl md:text-3xl font-bold bg-[#f1613a] px-2 py-1 mb-6 uppercase">
              CLIENTS
            </span>
            <p className="text-lg md:text-xl leading-relaxed text-justify pr-4 md:pr-0">
              We can take your brand to the next level. Indeed, achieving results and doing justice to the digital strategy is always our immediate goal. Our team creates kickass marketing campaigns which deliver results.
            </p>
            {/* Orange bar at the bottom */}
            <div className="hidden md:block absolute bottom-0 left-0 w-full h-4 bg-[#f1613a]"></div>
          </div>

          {/* Right Box - Projects */}
          <div className="w-full md:w-1/2 bg-[#f1613a] text-white p-8 md:p-12 flex flex-col justify-start relative">
            <h3 className="text-6xl md:text-7xl lg:text-8xl font-extrabold mb-4">
              100+
            </h3>
            <span className="relative inline-block text-2xl  w-fit md:text-3xl font-bold bg-[#474747] px-2 py-1 mb-6 uppercase">
              PROJECTS
            </span>
            <p className="text-lg md:text-xl leading-relaxed text-justify pr-4 md:pr-0">
              Additionally, we are quite proficient in auxiliary digital marketing services such as SEO/SEM, Social Media Marketing, and all the other tool.
            </p>
            {/* Dark gray bar at the bottom */}
            <div className="hidden md:block absolute bottom-0 left-0 w-full h-4 bg-[#474747]"></div>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default AccuracySection;