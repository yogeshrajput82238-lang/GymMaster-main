import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/auth";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";
import { BASE_URL } from "../utils/fetchData";
import { FaStar } from "react-icons/fa";

const Feedback = () => {
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [loading, setLoading] = useState(false);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const { auth } = useAuth();

  // 🔹 Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!auth?.user) {
      toast.error("Please login first!");
      return;
    }

    if (message.length < 10) {
      toast.error("Message must be at least 10 characters");
      return;
    }

    if (rating === 0) {
      toast.error("Please select rating");
      return;
    }

    try {
      setLoading(true);

      await axios.post(`${BASE_URL}/api/v1/feedback/create-feedback`, {
        message,
        rating,
      });

      toast.success("Feedback submitted successfully 🎉");

      setMessage("");
      setRating(0);
      setFeedbackSubmitted(true);

    } catch (err) {
      console.error(err);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Success Screen
  if (feedbackSubmitted) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-r from-green-400 to-blue-500">
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center flex flex-col gap-4 animate-bounce">
          <h2 className="text-2xl font-bold text-green-600">
            🎉 Thank You!
          </h2>
          <p>Your feedback has been submitted.</p>
          <Link
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
            to="/"
          >
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-900 to-gray-700 px-4">

      <form
        onSubmit={handleSubmit}
        className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md flex flex-col gap-5"
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">
          💬 Submit Feedback
        </h2>

        {/* ⭐ Rating */}
        <div className="flex justify-center gap-2 text-2xl">
          {[...Array(5)].map((_, index) => {
            const current = index + 1;
            return (
              <FaStar
                key={index}
                className={`cursor-pointer transition ${
                  current <= (hover || rating)
                    ? "text-yellow-400"
                    : "text-gray-300"
                }`}
                onClick={() => setRating(current)}
                onMouseEnter={() => setHover(current)}
                onMouseLeave={() => setHover(null)}
              />
            );
          })}
        </div>

        {/* 📝 Message */}
        <div>
          <textarea
            placeholder="Write your feedback..."
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows="4"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <p className="text-xs text-gray-500 text-right">
            {message.length}/200
          </p>
        </div>

        {/* 🚀 Submit */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 rounded-lg text-white font-bold transition ${
            loading
              ? "bg-gray-400"
              : "bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-105"
          }`}
        >
          {loading ? "Submitting..." : "Submit Feedback"}
        </button>
      </form>
    </div>
  );
};

export default Feedback;