import React from 'react';

const ProcessAndTeamComponent = () => {
  const processSteps = [
    { title: 'Listen', image: '/listen.png' },
    { title: 'Discuss', image: '/discuss.png' },
    { title: 'Research', image: '/research.png' },
    { title: 'Analyze', image: '/analyze.png' },
    { title: 'Conceptualize', image: '/conceptualize.png' },
    { title: 'Strategize', image: '/strategize.png' },
    { title: 'Implement', image: '/implement.png' },
    { title: 'Result', image: '/result.png' },
    { title: 'Report', image: '/report.png' },
    { title: 'Support', image: '/support.png' },
  ];

  return (
    <div className="bg-white text-black p-8 md:p-16 ">
      {/* HOW WE DO? Section */}
      <div className=" container mx-auto px-6 max-w-6xl">
        <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-wide mb-12 inline-block">
          HOW WE DO?
        </h2>
        
        {/* Responsive Grid Container */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-8 gap-x-4 place-items-center">
          {processSteps.map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <img src={step.image} alt={step.title} className="w-16 h-16 object-contain mb-2" />
              <span className="text-lg md:text-xl font-semibold mt-2">{step.title}</span>
            </div>
          ))}
        </div>
      </div>

      {/* OUR TEAM Section */}
      {/* <div className='container mx-auto px-6 max-w-6xl'>
        <h2 className="text-4xl md:text-6xl font-extrabold uppercase tracking-wide mb-10 text-center md:text-left">
          OUR TEAM
        </h2>
        <p className="text-xl md:text-2xl text-gray-700">
          We Are A Team of 25+ Print & Digital Professionals
        </p>
      </div> */}
    </div>
  );
};

export default ProcessAndTeamComponent;