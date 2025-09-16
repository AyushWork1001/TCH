import React from 'react';

const ClientsSection1 = () => {
  const clients = [
    { name: 'ICICI Prudential', logo: '/ICICI.png' },
    { name: 'Shinhan Bank India', logo: '/sinhan.png' },
    { name: 'Ageas Federal', logo: '/ageas.png' },
    { name: 'Star Health', logo: '/star.png' },
    { name: 'Hayah UAE', logo: '/hayah.png' },
  ];

  const topRowClients = clients.slice(0, 3);
  const bottomRowClients = clients.slice(3);

  return (
    <div id='client' className="bg-white p-8 md:p-16">

         <div className="container mx-auto px-6 max-w-6xl">
                      {/* Title */}
        <h2 className="text-4xl md:text-5xl mb-12 lg:text-6xl font-extrabold md:pb-8 text-center leading-tight tracking-tight">
        OUR CORPORATE & INTERNATIONAL CLIENTS
      </h2>
      
      {/* Logos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* First Row (3 columns) */}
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

      {/* Second Row (2 columns, centered) */}
      <div className="flex justify-center mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-x-48">
          {bottomRowClients.map((client, index) => (
            <div key={index} className="flex justify-center items-center">
              <img 
                src={client.logo} 
                alt={`${client.name} logo`} 
                className="max-w-[200px] h-auto"
              />
            </div>
          ))}
        </div>
      </div>

         </div>

    </div>
  );
};

export default ClientsSection1;