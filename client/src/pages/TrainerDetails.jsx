import React, { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaWhatsapp, FaArrowLeft, FaStar } from "react-icons/fa";

import {
  trainerImg1,
  trainerImg2,
  trainerImg3,
  trainerImg4,
} from "../images";

const TrainerDetails = () => {
  const { trainerId } = useParams(); // ✅ correct param
  const navigate = useNavigate();

  // 🔝 Scroll Top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // 🔥 Dynamic Trainer Data
  const trainers = [
    {
      id: "1",
      name: "John",
      age: 48,
      address: "Agra, India",
      phone: "919876543210",
      desc: "Very experienced coach.",
      exp: "15 Years",
      specialization: "Bodybuilding",
      rating: 5,
      img: trainerImg1,
    },
    {
      id: "2",
      name: "Alish",
      age: 40,
      address: "Tokyo, Japan",
      phone: "916785436854",
      desc: "Expert in modern techniques.",
      exp: "10 Years",
      specialization: "CrossFit",
      rating: 4,
      img: trainerImg2,
    },
    {
      id: "3",
      name: "Rey",
      age: 33,
      address: "Iran",
      phone: "917689756467",
      desc: "Strict and disciplined coach.",
      exp: "8 Years",
      specialization: "Strength Training",
      rating: 4,
      img: trainerImg3,
    },
    {
      id: "4",
      name: "Akon",
      age: 35,
      address: "New Zealand",
      phone: "9175758797759",
      desc: "Focus and discipline master.",
      exp: "12 Years",
      specialization: "Fat Loss",
      rating: 5,
      img: trainerImg4,
    },
  ];

  // 🔍 Find Trainer
  const trainer = trainers.find((t) => t.id === trainerId);

  // ❌ Not Found
  if (!trainer) {
    return (
      <h1 className="text-center text-white text-3xl py-20">
        Trainer Not Found ❌
      </h1>
    );
  }

  return (
    <section className="py-20 bg-gray-900 text-white min-h-screen">

      {/* 🔙 Back Button */}
      <div className="container mx-auto px-6 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 bg-red-500 px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          <FaArrowLeft /> Back
        </button>
      </div>

      <h2 className="text-center text-4xl font-bold mb-10 text-red-500">
        Trainer Detail 💪
      </h2>

      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* 🖼️ Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <img
            src={trainer.img}
            alt={trainer.name}
            className="w-full max-w-[80%] mx-auto rounded-xl shadow-lg hover:scale-105 transition"
          />
        </motion.div>

        {/* 📄 Details */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white text-black p-6 rounded-xl shadow-lg space-y-3"
        >
          <h2 className="text-3xl font-bold text-red-500">
            {trainer.name}
          </h2>

          <p>Age: {trainer.age}</p>
          <p>Address: {trainer.address}</p>
          <p>Experience: {trainer.exp}</p>
          <p>Specialization: {trainer.specialization}</p>

          {/* ⭐ Rating */}
          <div className="flex gap-1 text-yellow-500">
            {Array.from({ length: trainer.rating }).map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>

          <p className="text-gray-600">{trainer.desc}</p>

          {/* 📲 WhatsApp */}
          <a
            href={`https://api.whatsapp.com/send?phone=${trainer.phone}&text=Hello ${trainer.name}, I want training`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition mt-4"
          >
            <FaWhatsapp /> Contact Trainer
          </a>
        </motion.div>
      </div>

      {/* 🔗 Go Home */}
      <div className="mt-10 flex justify-center">
        <Link
          to="/"
          className="text-white bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded-lg"
        >
          Go Home
        </Link>
      </div>
    </section>
  );
};

export default TrainerDetails;