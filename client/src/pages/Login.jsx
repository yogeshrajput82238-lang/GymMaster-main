import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/auth";
import { Input } from "../components";
import { BASE_URL } from "../utils/fetchData";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaEye, FaEyeSlash, FaGoogle, FaGithub } from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { auth, setAuth } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [remember, setRemember] = useState(false);

  // 🔄 Handle Change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🚀 Submit
  const onSubmit = async (e) => {
    e.preventDefault();

    const { email, password } = form;

    // 🔍 Validation
    if (!email || !password) {
      return toast.error("All fields required");
    }

    try {
      setLoading(true);

      const res = await axios.post(`${BASE_URL}/api/v1/auth/login`, {
        email,
        password,
      });

      if (res.data.success) {
        toast.success("Login Successful 🎉");

        setAuth({
          ...auth,
          user: res.data.user,
          token: res.data.token,
        });

        if (remember) {
          localStorage.setItem("auth", JSON.stringify(res.data));
        } else {
          sessionStorage.setItem("auth", JSON.stringify(res.data));
        }

        navigate(location.state || "/dashboard");
      } else {
        toast.error(res.data.message);
      }
    } catch (err) {
      toast.error("Server Error 🚨");
    } finally {
      setLoading(false);
    }
  };

  // 🎬 AOS Init
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800">

      {/* Card */}
      <form
        onSubmit={onSubmit}
        data-aos="zoom-in"
        className="w-full max-w-md p-8 rounded-xl backdrop-blur-lg bg-white/10 border border-white/20 shadow-xl flex flex-col gap-4"
      >
        <h2 className="text-3xl text-white font-bold text-center">
          GYM LOVE (YOGESH) 👋
        </h2>

        {/* Email */}
        <Input
          name="email"
          type="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
        />

        {/* Password */}
        <div className="relative">
          <Input
            name="password"
            type={showPass ? "text" : "password"}
            placeholder="Enter Password"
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

        {/* Remember + Forgot */}
        <div className="flex justify-between items-center text-sm text-gray-300">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={remember}
              onChange={() => setRemember(!remember)}
            />
            Remember Me
          </label>

          <Link to="/forgot-password" className="hover:underline text-blue-400">
            Forgot?
          </Link>
        </div>

        {/* Button */}
        <button
          disabled={loading}
          className={`py-3 rounded-lg font-semibold transition ${
            loading
              ? "bg-gray-500"
              : "bg-red-500 hover:bg-red-600 hover:scale-105"
          }`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 text-gray-400">
          <hr className="flex-1" />
          OR
          <hr className="flex-1" />
        </div>

        {/* Social Login (UI Only) */}
        <div className="flex gap-3">
          <button className="flex-1 bg-white text-black py-2 rounded flex items-center justify-center gap-2 hover:scale-105 transition">
            <FaGoogle /> Google
          </button>

          <button className="flex-1 bg-gray-800 py-2 rounded flex items-center justify-center gap-2 hover:scale-105 transition">
            <FaGithub /> Github
          </button>
        </div>

        {/* Register */}
        <p className="text-center text-gray-300">
          Don't have account?{" "}
          <Link to="/register" className="text-blue-400 underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;