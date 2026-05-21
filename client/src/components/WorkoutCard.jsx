import React from "react";

const WorkoutCard = ({ day, data }) => {
  return (
    <div className="bg-gray-900 p-5 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300">
      
      {/* Day */}
      <h2 className="text-red-400 text-2xl font-bold mb-2">
        {day}
      </h2>

      {/* Title */}
      <h3 className="text-white text-lg mb-3">
        {data.title}
      </h3>

      {/* Exercise List */}
      <ul className="list-disc ml-5 text-gray-300 space-y-1">
        {data.exercises.map((ex, index) => (
          <li key={index}>{ex}</li>
        ))}
      </ul>
    </div>
  );
};

export default WorkoutCard;