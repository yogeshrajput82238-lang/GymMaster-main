const ExerciseCard = ({ exercise }) => {
  return (
    <div className="border p-3 rounded-lg shadow">
      <h3>{exercise.name}</h3>
    </div>
  );
};

export default ExerciseCard;