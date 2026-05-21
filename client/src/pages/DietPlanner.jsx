import React from "react";
import { dietPlan } from "../data/dietPlan";

const DietPlanner = () => {
  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <h1 className="text-4xl text-center mb-10">🍗 Diet Plan</h1>

      <div className="grid md:grid-cols-2 gap-5">
        {Object.entries(dietPlan).map(([meal, items]) => (
          <div key={meal} className="bg-gray-900 p-4 rounded">
            <h2 className="text-green-400 text-xl capitalize">{meal}</h2>

            <ul className="list-disc ml-5 mt-2">
              {items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

          </div>
        ))}
      </div>
    </div>
  );
};

export default DietPlanner;