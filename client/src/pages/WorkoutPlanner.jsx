import React from "react";
import { weeklySplit } from "../data/weeklySplit";
import WorkoutCard from "../components/WorkoutCard";

const WorkoutPlanner = () => {
  return (
    <div className="min-h-screen bg-black text-white p-6">
      <h1 className="text-4xl text-center mb-10">💪 Workout Plan</h1>

      <div className="grid md:grid-cols-3 gap-5">
        {Object.entries(weeklySplit).map(([day, data]) => (
          <WorkoutCard key={day} day={day} data={data} />
        ))}
      </div>
    </div>
  );
};

export default WorkoutPlanner;