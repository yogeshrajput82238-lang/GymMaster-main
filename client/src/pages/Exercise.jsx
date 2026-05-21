import React, { useState, useEffect } from 'react';
import { ExerciseCard, SearchInput } from '../components';
import { fetchData, exerciseOptions } from '../utils/fetchData';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Exercise = () => {
  const [bodyPart, setBodyPart] = useState("all");
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 1000 });

    const fetchExercisesData = async () => {
      try {
        const data = await fetchData(
          'https://exercisedb.p.rapidapi.com/exercises',
          exerciseOptions
        );
        setExercises(data);
        setLoading(false);
      } catch (error) {
        console.log(error);
      }
    };

    fetchExercisesData();
  }, []);

  return (
    <section className='bg-gray-900 min-h-screen p-4'>

      {loading ? (
        <h1 className='text-white text-center text-3xl'>Loading...</h1>
      ) : (
        <>
          <div data-aos="fade-up">
            <SearchInput
              setExercises={setExercises}
              bodyPart={bodyPart}
              setBodyPart={setBodyPart}
            />
          </div>

          <div data-aos="fade-up">
            <ExerciseCard
              exercises={exercises}
              bodyPart={bodyPart}
            />
          </div>
        </>
      )}

    </section>
  );
};

export default Exercise;