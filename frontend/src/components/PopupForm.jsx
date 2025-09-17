import React, { useState } from 'react';

const PopupForm = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ name: '', phone: '' });
  const [submitted, setSubmitted] = useState(false); // track if form is submitted

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true); // disable button and change text

    try {
      // Send to PHP backend (optional)
      await fetch('/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData),
      });
    } catch (error) {
      console.error(error);
    }

    // Reset form (optional) and auto-close popup after 2 seconds
    setFormData({ name: '', phone: '' });
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-[60]">
      <div
        className="
          bg-white p-8 rounded-lg shadow-xl w-full max-w-md relative
          transform transition-all duration-600 ease-out
          opacity-0 scale-95
          animate-[fadeInScale_0.9s_ease-out_forwards]
        "
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl font-bold"
        >
          &times;
        </button>

        <h3 className="text-3xl font-bold text-[#f1613a] mb-6 text-center">
          Get in Touch
        </h3>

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
              disabled={submitted} // disable input after submit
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
              disabled={submitted} // disable input after submit
            />
          </div>

          <button
            type="submit"
            disabled={submitted} // disable button after submit
            className={`w-full font-bold py-3 px-4 rounded-md transition duration-300 ${
              submitted
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-[#f1613a] text-white hover:bg-orange-700'
            }`}
          >
            {submitted ? 'Success' : 'Submit'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default PopupForm;
