// Card.jsx
import React from "react";

const Card = ({ name, course, feedback }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-5 max-w-sm mx-auto border border-gray-200 hover:shadow-lg transition">
      <h3 className="text-lg font-semibold text-blue-600 mb-2">{name}</h3>
      <p className="text-gray-700 mb-1">
        <span className="font-medium">Course:</span> {course}
      </p>
      <p className="text-gray-600 italic mt-2 border-t pt-2">"{feedback}"</p>
    </div>
  );
};

export default Card;
