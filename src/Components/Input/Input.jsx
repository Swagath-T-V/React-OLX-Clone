import React from 'react';

const Input = ({ value, setInput, placeholder }) => {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => setInput(e.target.value)}
      placeholder={placeholder}
      className="w-full border border-gray-300 rounded-md p-2 mb-3 focus:outline-none focus:ring-2" />
  );
};

export default Input;
