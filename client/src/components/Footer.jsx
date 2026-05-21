import React, { useState, useEffect } from "react";
import {
  FaWhatsapp,
  FaYoutube,
  FaFacebook,
  FaLinkedin,
  FaInstagram,
  FaGithub,
  FaMoon,
  FaSun,
  FaDumbbell,
  FaUsers,
  FaFire,
} from "react-icons/fa";
import { motion } from "framer-motion";
import axios from "axios";

import {
  sponsorImg1,
  sponsorImg2,
  sponsorImg3,
  sponsorImg4,
} from "../images";

const Footer = () => {
  const [dark, setDark] = useState(true);
  const [email, setEmail] = useState("");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  // 🔥 Newsletter API
  const handleSubscribe = async () => {
    if (!email) return alert("Enter email first");
    try {
      await axios.post("http://localhost:5000/api/newsletter", { email });
      alert("Welcome to Fitness Club 💪");
      setEmail("");
    } catch {
      alert("Server Error");
    }
  };

  // 🔗 Social Links
  const socialLinks = [
    {
      icon: <FaGithub />,
      link: "https://github.com/yogeshrajput82238-lang",
      color: "hover:bg-gray-700",
    },
    {
      icon: <FaYoutube />,
      link: "https://youtube.com/@modelsom_rajput1",
      color: "hover:bg-red-600",
    },
    {
      icon: <FaInstagram />,
      link: "https://www.instagram.com/yogesh_rajput.0",
      color: "hover:bg-pink-500",
    },
 
  ];

  // 🏆 Gym Stats (Dynamic)
  const stats = [
  { 
    icon: <FaUsers />, 
    value: "5K+", 
    label: "Members",
    link: "/members"   // 👉 your route
  },
  { 
    icon: <FaDumbbell />, 
    value: "50+", 
    label: "Trainers",
    link: "/trainers"
  },
  { 
    icon: <FaFire />, 
    value: "10+", 
    label: "Experience",
    link: "/about"
  },
];

  const sponsors = [sponsorImg1, sponsorImg2, sponsorImg3, sponsorImg4];

  // 🔥 Animation
  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <>
      {/* 💬 Floating WhatsApp */}
      <a
        href="https://api.whatsapp.com/send?phone=919302743273&text=JOIN GYM"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full text-white text-2xl shadow-xl hover:scale-110 transition z-50 animate-bounce"
      >
        <FaWhatsapp />
      </a>

      <footer className="relative bg-black/80 backdrop-blur-xl text-white pt-20 pb-10 border-t border-red-500/20">

        {/* 🌙 Toggle */}
      <div className="absolute top-5 right-5">
  <button
    onClick={() => setDark(!dark)}
    className={`p-3 rounded-full text-xl transition 
    ${dark 
      ? "bg-black text-white"   // 🌙 Dark mode
      : "bg-white text-black shadow-lg" // ☀️ Light mode
    }`}
  >
    {dark ? <FaSun /> : <FaMoon />}
  </button>
</div>
        <div className="container mx-auto px-6">

          {/* 🔥 GYM TITLE */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold text-red-500 tracking-wide">
              MODEL SOM RAJPUT GYM
            </h1>
            <p className="text-gray-400 mt-2">
              Build Your Body • Transform Your Life 💪
            </p>
          </div>

          {/* 🏆 STATS */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          >
            {stats.map((s, i) => (
              <motion.div
                key={i}
                variants={item}
                className="bg-white/10 p-6 rounded-xl text-center hover:scale-105 transition"
              >
                <div className="text-3xl text-red-500 mb-2">{s.icon}</div>
                <h2 className="text-2xl font-bold">{s.value}</h2>
                <p className="text-gray-400">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* GRID */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
          >

            {/* About */}
            <motion.div variants={item}>
              <h2 className="text-xl font-bold mb-4 text-red-400">About Gym</h2>
              <p className="text-gray-400">
                Premium fitness training with expert coaches. Transform your
                body with the best gym experience.
              </p>
            </motion.div>

            {/* Newsletter */}
            <motion.div variants={item}>
              <h2 className="text-xl font-bold mb-4 text-red-400">
                Join Fitness Club
              </h2>
              <div className="flex flex-col gap-3">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                  className="px-4 py-3 rounded-lg text-black"
                />
                <button
                  onClick={handleSubscribe}
                  className="bg-red-500 py-3 rounded-lg hover:bg-red-600 transition"
                >
                  Join Now 💪
                </button>
              </div>
            </motion.div>

            {/* Social */}
            <motion.div variants={item}>
              <h2 className="text-xl font-bold mb-4 text-red-400">
                Follow Us
              </h2>
              <div className="flex gap-4 flex-wrap">
                {socialLinks.map((item, i) => (
                  <a
                    key={i}
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className={`p-4 bg-white/10 rounded-full text-xl hover:scale-110 transition ${item.color}`}
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Sponsors */}
            <motion.div variants={item}>
              <h2 className="text-xl font-bold mb-4 text-red-400">
                Partners
              </h2>
              <div className="flex flex-wrap gap-4">
                {sponsors.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt="sponsor"
                    className="w-20 bg-white p-2 rounded-lg hover:scale-110 transition"
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom */}
          <div className="border-t border-gray-700 mt-12 pt-6 text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Yogesh Rajput Gym | All Rights Reserved 🔥
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;