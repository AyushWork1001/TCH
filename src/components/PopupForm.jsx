import React from 'react';

const PopupForm = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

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

        <form>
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
              className="w-full px-4 py-2 border rounded-md "
              placeholder="+91 9999999999"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#f1613a] text-white font-bold py-3 px-4 rounded-md hover:bg-orange-700 transition duration-300"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default PopupForm;
