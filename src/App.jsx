// import React, { useState, useEffect } from 'react';
import Navbar from "./components/Navbar";
import FrontPage from "./components/Frontpage";
import AboutUs from "./components/AboutUs";
import AccuracySection from "./components/AccuracySection";
import WhatWeDo from "./components/WhatWeDo";
import ProcessAndTeamComponent from "./components/ProcessAndTeamComponent";
import ClientsSection1 from "./components/ClientsSection1";
import ClientsSection2 from "./components/ClientsSection2";
import ClientsSection3 from "./components/ClientsSection3";
import ContactSection from "./components/ContactSection";
import PopupForm from "./components/PopupForm";
import StickyButton from "./components/StickyButton";
import WhatsAppButton from './components/WhatsAppButton';

const App = () => {
  // const [isModalOpen, setIsModalOpen] = useState(false);

  // const toggleModal = () => {
  //   setIsModalOpen(!isModalOpen);
  // };

  // // 🔹 Show popup automatically after 3 seconds on page load
  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setIsModalOpen(true);
  //   }, 2000); // 3000ms = 3s

  //   return () => clearTimeout(timer); // cleanup on unmount
  // }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F15A34]">
      <Navbar />
      <FrontPage />
      <AboutUs />
      <AccuracySection />
      <WhatWeDo />
      <ProcessAndTeamComponent />
      <ClientsSection1 />
      <ClientsSection2 />
      <ClientsSection3 />
      <ContactSection />
      <WhatsAppButton/>

      {/* Sticky button to open/close manually */}
      {/* <StickyButton onButtonClick={toggleModal} /> */}

      {/* PopupForm (auto shows after 3s delay) */}
      {/* <PopupForm isOpen={isModalOpen} onClose={toggleModal} /> */}
    </div>
  );
};

export default App;
