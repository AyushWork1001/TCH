import React from 'react';

const ClientsSection3 = () => {
  const clients = [
    { name: 'BJP', logo: '/bjp.png' },
    { name: 'MNS', logo: '/mns.png' },
    { name: 'shivsena', logo: '/shivsena.png' },
    { name: 'shivsenaUBT', logo: '/shivsenaUBT.png' },
  ];

  const topRowClients = clients.slice(0, 3);
  const bottomRowClients = clients.slice(3); // This will contain only the last image

  return (
    <div className="bg-white p-8 md:p-16">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Title */}
        {/* <h2 className="text-4xl md:text-5xl mb-12 lg:text-6xl font-extrabold leading-tight tracking-tight text-center"> */}
        <h2 className="text-4xl md:text-5xl mb-12 lg:text-6xl font-extrabold md:pb-8 text-center leading-tight tracking-tight">

          OUR POLITICAL CLIENTS
        </h2>
        
        {/* First Row (3 columns) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {topRowClients.map((client, index) => (
            <div key={index} className="flex justify-center items-center">
              <img 
                src={client.logo} 
                alt={`${client.name} logo`} 
                className="max-w-[300px] h-auto"
              />
            </div>
          ))}
        </div>

        {/* Second Row (1 centered column) */}
        {bottomRowClients.length > 0 && ( // Only render if there are images for the second row
          <div className="flex justify-center mt-8">
            {/* For a single centered item, you don't strictly need a grid here, but a flex column works well */}
            <div className="flex flex-col items-center">
              <img 
                src={bottomRowClients[0].logo} 
                alt={`${bottomRowClients[0].name} logo`} 
                className="max-w-[200px] h-auto"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientsSection3;