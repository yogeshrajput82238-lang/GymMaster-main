import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/auth';
import { Heading, Loader } from '../../components';
import { BASE_URL } from '../../utils/fetchData';
import { FaStar } from "react-icons/fa";

const Feedbacks = () => {
  const { auth } = useAuth();

  const [feedbacks, setFeedbacks] = useState([]);
  const [editingFeedback, setEditingFeedback] = useState(null);
  const [editedMessage, setEditedMessage] = useState('');
  const [editedRating, setEditedRating] = useState(1);
  const [search, setSearch] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // 📥 Fetch Data
  useEffect(() => {
    const getAllUserFeedbacks = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${BASE_URL}/api/v1/auth/get-all-user-feedback`);

        if (res.data.success) {
          setFeedbacks(res.data.newFeedback);
        }

        setLoading(false);
      } catch (err) {
        setError("Error loading feedback");
        setLoading(false);
      }
    };

    getAllUserFeedbacks();
  }, []);

  // ✏️ Edit
  const handleEditFeedback = (feedback) => {
    setEditingFeedback(feedback);
    setEditedMessage(feedback.message);
    setEditedRating(feedback.rating);
  };

  // 🔄 Update
  const handleUpdateFeedback = async (feedbackId) => {
    try {
      const res = await axios.put(`${BASE_URL}/api/v1/feedback/update-feedback/${feedbackId}`, {
        message: editedMessage,
        rating: editedRating,
      });

      setFeedbacks(prev =>
        prev.map(f => f._id === feedbackId ? res.data.updatedFeedback : f)
      );

      setEditingFeedback(null);
    } catch {
      setError("Update failed");
    }
  };

  // 🗑️ Delete
  const handleDeleteFeedback = async (feedbackId) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await axios.delete(`${BASE_URL}/api/v1/feedback/delete-feedback/${feedbackId}`);
      setFeedbacks(prev => prev.filter(f => f._id !== feedbackId));
    } catch {
      setError("Delete failed");
    }
  };

  // 🔍 Filter
  const filteredFeedbacks = feedbacks.filter(f =>
    f.message.toLowerCase().includes(search.toLowerCase())
  );

  // ⭐ Star UI
  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <FaStar key={i} className={i < rating ? "text-yellow-400" : "text-gray-400"} />
    ));
  };

  if (!auth.user) {
    return <div className="text-white text-center mt-20">Login required</div>;
  }

  if (loading) return <Loader />;

  return (
    <section className="bg-gray-900 min-h-screen py-10 px-4">

      <Heading name="Your Feedback 💬" />

      {/* 🔍 Search */}
      <div className="max-w-md mx-auto mb-6">
        <input
          placeholder="Search feedback..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 rounded text-black"
        />
      </div>

      {error && <p className="text-red-500 text-center">{error}</p>}

      {filteredFeedbacks.length === 0 ? (
        <div className="text-center text-gray-400 text-xl mt-20">
          No feedback found 😔
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">

          {filteredFeedbacks.map((feedback) => (
            <div
              key={feedback._id}
              className={`p-5 rounded-xl shadow-lg transition hover:scale-105 
              ${feedback.user._id === auth.user._id ? "bg-green-800" : "bg-gray-800"}`}
            >

              {editingFeedback?._id === feedback._id ? (
                <>
                  <textarea
                    className="w-full p-2 rounded text-black"
                    value={editedMessage}
                    onChange={(e) => setEditedMessage(e.target.value)}
                  />

                  <select
                    className="w-full p-2 mt-2 rounded text-black"
                    value={editedRating}
                    onChange={(e) => setEditedRating(e.target.value)}
                  >
                    {[1,2,3,4,5].map(n => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>

                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => handleUpdateFeedback(feedback._id)}
                      className="bg-blue-500 px-3 py-1 rounded"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingFeedback(null)}
                      className="bg-gray-400 px-3 py-1 rounded"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-white">
                    {feedback.user.name}
                  </h3>

                  {/* ⭐ Stars */}
                  <div className="flex gap-1 mt-1">
                    {renderStars(feedback.rating)}
                  </div>

                  <p className="text-gray-300 mt-2">
                    {feedback.message}
                  </p>

                  {/* 📅 Date */}
                  <p className="text-sm text-gray-400 mt-2">
                    {new Date(feedback.createdAt).toLocaleDateString()}
                  </p>

                  <div className="flex justify-end gap-2 mt-4">
                    <button
                      onClick={() => handleEditFeedback(feedback)}
                      className="bg-yellow-500 px-3 py-1 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteFeedback(feedback._id)}
                      className="bg-red-500 px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}

            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Feedbacks;