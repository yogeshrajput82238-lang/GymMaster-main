import React, { useEffect, useState } from 'react';
import { heroImg } from '../images';
import { ButtonOutline, Button } from "./";
import { Link } from 'react-router-dom';
import { useAuth } from '../context/auth';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Hero = () => {
  const { auth } = useAuth();

  const texts = ["Fitness", "Strength", "Energy", "Transformation"];
  const [textIndex, setTextIndex] = useState(0);

  // 🔄 Text animation
  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % texts.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // 🎬 AOS Init
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 120,
      easing: 'ease-in-out',
      once: true
    });
  }, []);

  // 📊 Counter Animation
  const Counter = ({ end }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 50);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 50);

      return () => clearInterval(timer);
    }, [end]);

    return <>{count}+</>;
  };

  return (
    <main className="relative overflow-hidden">

      {/* 🔥 Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-blue-900 z-[-2]" />

      {/* 🔵 Floating Blobs */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500 opacity-20 blur-3xl rounded-full animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-green-500 opacity-20 blur-3xl rounded-full animate-pulse"></div>

      <div className="container mx-auto px-6 py-16 lg:py-24">
        <div className="flex flex-col-reverse md:flex-row items-center gap-10">

          {/* 🔥 LEFT CONTENT */}
          <div className="md:w-1/2 text-center md:text-left" data-aos="fade-right">

            {/* 🔥 Heading */}
            <h1 className="text-white text-5xl lg:text-7xl font-bold leading-tight">
              Build Your <br />
              <span className="text-blue-400 transition-all duration-500">
                {texts[textIndex]}
              </span>
            </h1>

            <p className="text-gray-300 mt-4 text-lg max-w-md">
              Transform your body with expert trainers, personalized workouts & powerful motivation 🚀
            </p>

            {/* 🎯 CTA */}
            <div className="mt-8 flex justify-center md:justify-start gap-4">
              {!auth?.user ? (
                <>
                  <Link to="/register">
                    <ButtonOutline text="Join Now" />
                  </Link>
                  <Link to="/login">
                    <Button text="Login" />
                  </Link>
                </>
              ) : (
                <Link to="/exercises">
                  <Button text="Start Workout 💪" />
                </Link>
              )}
            </div>

            {/* 📊 Stats */}
            <div className="flex justify-center md:justify-start gap-8 mt-10 text-white">

              <div className="text-center">
                <h3 className="text-3xl font-bold text-green-400">
                  <Counter end={1000} />
                </h3>
                <p className="text-sm">Members</p>
              </div>

              <div className="text-center">
                <h3 className="text-3xl font-bold text-blue-400">
                  <Counter end={10} />
                </h3>
                <p className="text-sm">Trainers</p>
              </div>

              <div className="text-center">
                <h3 className="text-3xl font-bold text-red-400">
                  <Counter end={50} />
                </h3>
                <p className="text-sm">Experience</p>
              </div>

            </div>

          </div>

          {/* 🖼️ RIGHT IMAGE */}
          <div className="md:w-1/2 relative" data-aos="zoom-in">

            {/* 🟢 Badge */}
            <div className="absolute top-5 left-5 bg-green-500 text-white px-4 py-1 rounded-full text-sm animate-bounce shadow-lg">
              💪 Best Gym 2026
            </div>

            {/* 🧊 Glass Card */}
            <div className="absolute bottom-5 right-5 bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg text-white shadow-lg">
              ⭐ Rated 5.0 Fitness Club
            </div>

            <img
              src={heroImg}
              alt="hero"
              className="w-full rounded-xl shadow-2xl hover:scale-105 transition duration-500"
            />
          </div>

        </div>
      </div>

      {/* ⬇️ Scroll Indicator */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 animate-bounce text-white text-sm">
        ↓ Scroll Down
      </div>

    </main>
  );
};

export default Hero;