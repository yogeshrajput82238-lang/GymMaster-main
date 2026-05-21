import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { Input } from "../components";
import { BASE_URL } from "../utils/fetchData";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaEye, FaEyeSlash, FaDumbbell, FaPhoneAlt } from "react-icons/fa";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    city: "",
    contact: "",
  });

  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    const { name, email, password, confirmPassword, city, contact } = form;

    if (!/^[A-Za-z ]+$/.test(name)) return toast.error("Invalid Name");
    if (!/^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/.test(email))
      return toast.error("Invalid Email");
    if (password !== confirmPassword)
      return toast.error("Passwords do not match");

    try {
      setLoading(true);

      const res = await axios.post(`${BASE_URL}/api/v1/auth/register`, {
        name,
        email,
        password,
        city,
        contact,
      });

      if (res.data.success) {
        toast.success("Registered Successfully 🎉");
        navigate("/login");
      } else {
        toast.error(res.data.message);
      }
    } catch {
      toast.error("Server Error 🚨");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">

      {/* 🔥 LEFT SIDE (GYM DETAILS) */}
      <div className="bg-gradient-to-br from-red-600 to-black text-white flex flex-col justify-center items-center p-10 gap-6">
        
        <div data-aos="fade-right" className="text-center">
          <h1 className="text-4xl font-bold flex items-center justify-center gap-2">
            <FaDumbbell /> MODEL SOM GYM
          </h1>
          <p className="mt-3 text-gray-200">
            Build your dream body with professional trainers 💪
          </p>
        </div>

        {/* Features */}
        <div className="space-y-3 text-center" data-aos="fade-up">
          <p>🔥 Personal Training</p>
          <p>🔥 Weight Loss Programs</p>
          <p>🔥 Muscle Gain Plans</p>
          <p>🔥 Modern Equipment</p>
        </div>

        {/* Contact */}
        <div className="flex items-center gap-2 mt-4" data-aos="zoom-in">
          <FaPhoneAlt />
          <span>+91 9302743273</span>
        </div>

        <Link
          to="/"
          className="mt-6 px-6 py-2 bg-white text-black rounded-lg hover:bg-gray-200 transition"
        >
          Back to Home
        </Link>
      </div>

      {/* 🔥 RIGHT SIDE (REGISTER FORM) */}
      <div className="flex justify-center items-center bg-gray-900 p-6">

        <form
          onSubmit={onSubmit}
          data-aos="fade-left"
          className="backdrop-blur-lg bg-white/10 border border-white/20 p-8 rounded-xl shadow-lg w-full max-w-md flex flex-col gap-4"
        >
          <h2 className="text-3xl text-white font-bold text-center">
            Register 🚀
          </h2>

          <Input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />

          <Input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          {/* Password */}
          <div className="relative">
            <Input
              name="password"
              type={showPass ? "text" : "password"}
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
            />
            <span
              onClick={() => setShowPass(!showPass)}
              className="absolute right-4 top-3 text-white cursor-pointer"
            >
              {showPass ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <Input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
          />

          <Input
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
          />

          <Input
            name="contact"
            placeholder="Phone Number"
            value={form.contact}
            onChange={handleChange}
          />

          <Link to="/login" className="text-gray-300 text-sm text-center">
            Already have account?{" "}
            <span className="text-blue-400 underline">Login</span>
          </Link>

          <button
            disabled={loading}
            className={`py-3 rounded-lg font-semibold transition ${
              loading
                ? "bg-gray-500"
                : "bg-red-500 hover:bg-red-600 hover:scale-105"
            }`}
          >
            {loading ? "Creating..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;