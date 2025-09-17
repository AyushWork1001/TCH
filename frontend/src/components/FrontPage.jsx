import React, { useState } from "react";

const FrontPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);

    try {
      // The API endpoint has been updated to point to your new PHP file on cPanel
      const response = await fetch("https://marketing.tch.digital/contact.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        console.log("Email sent successfully!");
      } else {
        console.error("Failed to send email.");
      }
    } catch (error) {
      console.error("Error:", error);
    }

    setFormData({ name: "", email: "", phone: "" });

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div className="bg-[#f1613a] h-screen flex items-center justify-center p-4 md:p-8 relative">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-center md:justify-between space-y-8 md:space-y-0 md:space-x-8">
          {/* Left Section: Logo and Tagline */}
          <div className="flex-none md:flex-1 md:max-w-md flex flex-col items-center text-white text-center">
            <img src="./b-logo.png" alt="TCH Logo" className="w-60 md:w-48 lg:w-94" />
            <h2 className="mt-4 text-4xl md:text-4xl lg:text-6xl font-semibold text-center leading-relaxed">
              Value driven <br /> Transformation
            </h2>
          </div>

          {/* Right Section: Get in Touch Form */}
          <div className="hidden md:block flex-none md:flex-1 md:max-w-md bg-white p-8 rounded-lg shadow-lg">
            <h3 className="text-3xl font-bold text-[#f1613a] mb-6 text-center">Get in Touch</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="name" className="block text-gray-700 font-bold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-4 py-2 border rounded-md"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={submitted}
                />
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 font-bold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-2 border rounded-md"
                  placeholder="youremail@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={submitted}
                />
              </div>
              <div className="mb-6">
                <label htmlFor="phone" className="block text-gray-700 font-bold mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full px-4 py-2 border rounded-md"
                  placeholder="+91 9999999999"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  disabled={submitted}
                />
              </div>
              <button
                type="submit"
                disabled={submitted}
                className={`w-full font-bold py-3 px-4 rounded-md transition duration-300 ${
                  submitted
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-[#f1613a] text-white hover:bg-orange-700"
                }`}
              >
                {submitted ? "Success" : "Submit"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FrontPage;