import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Input } from "../components";
import { useAuth } from "../context/auth";
import { BASE_URL } from "../utils/fetchData";
import { FaUserEdit, FaSave } from "react-icons/fa";

const Profile = () => {
  const navigate = useNavigate();
  const { auth, setAuth } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    city: "",
    contact: "",
    password: "",
  });

  const [edit, setEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState("");

  // 📊 Dummy stats (later API se connect karenge)
  const [stats] = useState({
    bookings: 5,
    reviews: 3,
  });

  // 🔄 Load user
  useEffect(() => {
    if (auth?.user) {
      setForm({
        name: auth.user.name,
        email: auth.user.email,
        city: auth.user.city,
        contact: auth.user.contact,
        password: "",
      });
    }
  }, [auth]);

  // 🔄 Handle Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🖼 Image Upload Preview
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  // 🚀 Update
  const updateUser = async (e) => {
    e.preventDefault();

    if (!/^[A-Za-z ]+$/.test(form.name)) {
      return toast.error("Invalid Name");
    }

    if (!/^[A-Za-z ]+$/.test(form.city)) {
      return toast.error("Invalid City");
    }

    if (!/^(9|8|7|6)\d{9}$/.test(form.contact)) {
      return toast.error("Invalid Phone");
    }

    try {
      setLoading(true);

      const { data } = await axios.put(
        `${BASE_URL}/api/v1/auth/user-profile`,
        form
      );

      if (data?.error) {
        toast.error(data.error);
      } else {
        setAuth({ ...auth, user: data.updatedUser });

        let ls = JSON.parse(localStorage.getItem("auth"));
        ls.user = data.updatedUser;
        localStorage.setItem("auth", JSON.stringify(ls));

        toast.success("Profile Updated ✅");
        setEdit(false);
      }
    } catch {
      toast.error("Update failed 🚨");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white">

      <div className="container mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">

        {/* 🔥 LEFT SIDE (PROFILE CARD) */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl text-center shadow-lg">

          <img
            src={preview || "https://i.pravatar.cc/150"}
            alt="profile"
            className="w-28 h-28 mx-auto rounded-full mb-4 border-4 border-red-500"
          />

          <input type="file" onChange={handleImage} className="text-sm" />

          <h2 className="text-xl font-bold mt-3">{form.name}</h2>
          <p className="text-gray-400">{form.email}</p>

          {/* 📊 Stats */}
          <div className="mt-6 flex justify-around">
            <div>
              <p className="text-2xl font-bold">{stats.bookings}</p>
              <p className="text-gray-400 text-sm">Bookings</p>
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.reviews}</p>
              <p className="text-gray-400 text-sm">Reviews</p>
            </div>
          </div>

          {/* Edit Toggle */}
          <button
            onClick={() => setEdit(!edit)}
            className="mt-6 flex items-center justify-center gap-2 bg-red-500 px-4 py-2 rounded-lg w-full"
          >
            <FaUserEdit /> {edit ? "Cancel" : "Edit Profile"}
          </button>
        </div>

        {/* 🔥 RIGHT SIDE (FORM) */}
        <div className="md:col-span-2 bg-white/10 backdrop-blur-lg p-8 rounded-xl shadow-lg">

          <h2 className="text-2xl font-bold mb-6">Profile Details</h2>

          <form onSubmit={updateUser} className="grid md:grid-cols-2 gap-4">

            <Input
              name="name"
              value={form.name}
              onChange={handleChange}
              disabled={!edit}
              placeholder="Name"
            />

            <Input
              name="email"
              value={form.email}
              disabled
              placeholder="Email"
            />

            <Input
              name="city"
              value={form.city}
              onChange={handleChange}
              disabled={!edit}
              placeholder="City"
            />

            <Input
              name="contact"
              value={form.contact}
              onChange={handleChange}
              disabled={!edit}
              placeholder="Phone"
            />

            {/* 🔐 Password */}
            <Input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              disabled={!edit}
              placeholder="New Password"
            />

            {/* Submit */}
            {edit && (
              <button
                disabled={loading}
                className="col-span-2 bg-green-500 py-3 rounded-lg flex justify-center items-center gap-2"
              >
                <FaSave /> {loading ? "Saving..." : "Save Changes"}
              </button>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Profile;