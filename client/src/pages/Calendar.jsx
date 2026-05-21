import React, { useState } from "react";

const Calendar = () => {
  const [completed, setCompleted] = useState([]);

  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  const toggleDay = (day) => {
    setCompleted((prev) =>
      prev.includes(day)
        ? prev.filter((d) => d !== day)
        : [...prev, day]
    );
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-4xl text-center mb-10">📅 Monthly Tracker</h1>

      <div className="grid grid-cols-7 gap-3">
        {days.map((day) => (
          <div
            key={day}
            onClick={() => toggleDay(day)}
            className={`p-4 text-center cursor-pointer rounded ${
              completed.includes(day) ? "bg-green-600" : "bg-gray-800"
            }`}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendar;