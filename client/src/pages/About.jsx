import React from "react";
import somImg from "../images/som4.jpg"; // 👈 your image path
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const About = () => {

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT IMAGE */}
        <div data-aos="fade-right">
          <img
            src={somImg}
            alt="Som Rajput Fitness"
            className="rounded-xl shadow-lg w-full h-[450px] object-cover hover:scale-105 transition"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div data-aos="fade-left">

          <h2 className="text-4xl font-bold mb-4 text-red-500">
            About Our Gym 💪
          </h2>

          <h3 className="text-xl font-semibold mb-2">
            Mark Your Attendance
          </h3>

          <p className="text-gray-300 mb-4 leading-relaxed">
            Welcome to our fitness world where dedication meets transformation.
            Our gym is not just about workouts — it's about building discipline,
            strength, and confidence. We provide world-class training
            facilities and expert guidance to help you achieve your dream body.
          </p>

          <p className="text-gray-400 mb-6">
            Train with passion, stay consistent, and become the best version of yourself.
          </p>

          {/* SOM RAJPUT INFO */}
          <div className="bg-gray-800 p-4 rounded-lg mb-6">
            <h4 className="text-lg font-bold text-green-400 mb-2">
              Model Som Rajput 🏆
            </h4>

            <p className="text-sm text-gray-300">
              Gwalior-based fitness model and athlete known for aesthetic physique
              and intense workout routines. He actively shares gym motivation,
              heavy lifting sessions, and lifestyle content across social media.
            </p>

            <ul className="text-sm mt-2 text-gray-400 list-disc pl-5">
              <li>🏋️ Fitness Model & Athlete</li>
              <li>📍 Gwalior, India</li>
              <li>🔥 Aesthetic Physique Specialist</li>
              <li>📱 Instagram & Facebook Creator</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;