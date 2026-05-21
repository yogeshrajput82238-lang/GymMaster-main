import React, { useEffect, useState, lazy, Suspense, useRef } from "react";
import axios from "axios";
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from "react-router-dom";

import { BASE_URL } from "../utils/fetchData";
import { Loader } from "../components";

// Lazy Load
const Hero = lazy(() => import("../components/Hero"));
const Plans = lazy(() => import("../components/Plans"));
const Trainers = lazy(() => import("../components/Trainers"));
const Reviews = lazy(() => import("../components/Reviews"));
const FAQ = lazy(() => import("../components/FAQ"));
const Contact = lazy(() => import("./Contact"));
const About = lazy(() => import("./About"));

const Home = () => {
  const navigate = useNavigate();
  const planRef = useRef();

  const [stats, setStats] = useState({
    users: 0,
    trainers: 0,
    plans: 0,
  });

  const [loading, setLoading] = useState(true);
  const [showPlans, setShowPlans] = useState(false);

  // 🔥 Fetch Stats
  const getStats = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/api/v1/stats`);
      if (res.data.success) {
        setStats(res.data.data);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    AOS.init({ duration: 1000 });
    getStats();
  }, []);

  return (
    <div className="bg-gray-900 text-white">

      {/* HERO */}
      <Suspense fallback={<Loader />}>
        <Hero />
      </Suspense>

      {/* 📊 STATS */}
      <section className="py-16 bg-black text-center">
        <h2 className="text-3xl font-bold mb-10" data-aos="fade-up">
          Our Achievements 🚀
        </h2>

        {loading ? (
          <Loader />
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            <div data-aos="zoom-in" className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-4xl text-red-500">1000+</h3>
            <p>Happy Members</p>
            </div>

            <div data-aos="zoom-in" className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-4xl text-green-500">{stats.trainers}4+</h3>
              <p>Expert Trainers</p>
            </div>

            <div data-aos="zoom-in" className="bg-gray-800 p-6 rounded-lg">
              <h3 className="text-4xl text-blue-500">{stats.plans}8+</h3>
              <p>Active Plans</p>
            </div>
          </div>
        )}
      </section>

      {/* ABOUT */}
      <Suspense fallback={<Loader />}>
        <About />
      </Suspense>

      {/* 💎 CTA SECTION */}
      <section className="py-16 text-center bg-gradient-to-r from-red-600 to-pink-600">
        <h2 className="text-3xl font-bold mb-4">
          Premium Membership 💎
        </h2>
        <p className="mb-6">Unlock all features and personal training</p>

        <div className="flex justify-center gap-4 flex-wrap">
          
          {/* Modal Button */}
          <button
            onClick={() => setShowPlans(true)}
            className="bg-white text-black px-6 py-3 rounded-lg hover:scale-105 transition"
          >
            Explore Plans
          </button>

          {/* Scroll Button */}
          <button
            onClick={() =>
              planRef.current.scrollIntoView({ behavior: "smooth" })
            }
            className="bg-black border px-6 py-3 rounded-lg"
          >
            View Plans ↓
          </button>

        </div>
      </section>

      {/* 🔥 PLANS */}
      <div ref={planRef}>
        <Suspense fallback={<Loader />}>
          <Plans />
        </Suspense>
      </div>

      {/* TRAINERS */}
      <Suspense fallback={<Loader />}>
        <Trainers />
      </Suspense>

      {/* REVIEWS */}
      <Suspense fallback={<Loader />}>
        <Reviews />
      </Suspense>

      {/* FAQ */}
      <Suspense fallback={<Loader />}>
        <FAQ />
      </Suspense>

      {/* 📧 NEWSLETTER */}
      <section className="py-16 text-center bg-black">
        <h2 className="text-3xl font-bold mb-4">
          Stay Updated 📩
        </h2>

        <div className="flex justify-center gap-2">
          <input
            type="email"
            placeholder="Enter Email"
            className="px-4 py-2 rounded text-white"
          />
          <button className="bg-red-500 px-5 py-2 rounded">
            Subscribe
          </button>
        </div>
      </section>

      {/* CONTACT */}
      <Suspense fallback={<Loader />}>
        <Contact />
      </Suspense>

      {/* ================= MODAL ================= */}
      {showPlans && (
        <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-50">

          <div className="bg-gray-900 p-6 rounded-xl w-[90%] max-w-4xl relative">

            {/* Close */}
            <button
              onClick={() => setShowPlans(false)}
              className="absolute top-3 right-3 text-white text-xl"
            >
              ✖
            </button>

            <h2 className="text-2xl text-center mb-6">
              Choose Your Plan 💪
            </h2>

            <div className="grid md:grid-cols-3 gap-6">

              {/* BASIC */}
              <div className="bg-gray-800 p-5 rounded-lg text-center">
                <h3 className="text-xl">Basic</h3>
                <p className="text-2xl text-red-500">₹999</p>
                <button
                  onClick={() => navigate("/plans")}
                  className="mt-3 bg-red-500 px-4 py-2 rounded"
                >
                  Select
                </button>
              </div>

              {/* PREMIUM */}
              <div className="bg-gray-800 p-5 rounded-lg text-center border-2 border-green-500 scale-105">
                <h3 className="text-xl">Premium 🔥</h3>
                <p className="text-2xl text-green-500">₹1999</p>
                <button
                  onClick={() => navigate("/plans")}
                  className="mt-3 bg-green-500 px-4 py-2 rounded"
                >
                  Select
                </button>
              </div>

              {/* PRO */}
              <div className="bg-gray-800 p-5 rounded-lg text-center">
                <h3 className="text-xl">Pro</h3>
                <p className="text-2xl text-blue-500">₹2999</p>
                <button
                  onClick={() => navigate("/plans")}
                  className="mt-3 bg-blue-500 px-4 py-2 rounded"
                >
                  Select
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Home;