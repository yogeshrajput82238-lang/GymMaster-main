import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";
import { Loader } from "../components";
import { useAuth } from "../context/auth";
import { TiTick } from "react-icons/ti";
import { IoClose } from "react-icons/io5";
import { FaHeart, FaRegHeart, FaStar } from "react-icons/fa";
import { BASE_URL } from "../utils/fetchData";
import AOS from "aos";
import "aos/dist/aos.css";

const PlanDetails = () => {
  const { auth } = useAuth();
  const { planid } = useParams();

  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState({});
  const [billing, setBilling] = useState("monthly");
  const [price, setPrice] = useState(0);

  const [coupon, setCoupon] = useState("");
  const [fav, setFav] = useState(false);

  // 📥 Fetch Plan
  const getSinglePlan = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${BASE_URL}/api/v1/plan/get-plan/${planid}`);

      if (res.data.success) {
        setPlan(res.data.plan);
        setPrice(res.data.plan.monthlyPlanAmount);
      }

      setLoading(false);
    } catch (err) {
      toast.error("Error loading plan");
      setLoading(false);
    }
  };

  useEffect(() => {
    getSinglePlan();
    AOS.init({ duration: 1000 });

    // ❤️ Favorite check
    const favPlans = JSON.parse(localStorage.getItem("favPlans")) || [];
    setFav(favPlans.includes(planid));
  }, [planid]);

  // 🔄 Billing Toggle
  const handleBilling = (type) => {
    setBilling(type);
    setPrice(
      type === "monthly"
        ? plan.monthlyPlanAmount
        : plan.yearlyPlanAmount
    );
  };

  // 🎟️ Apply Coupon
  const applyCoupon = () => {
    if (coupon === "GYM50") {
      setPrice(price / 2);
      toast.success("50% Discount Applied 🎉");
    } else {
      toast.error("Invalid Coupon");
    }
  };

  // ❤️ Favorite Toggle
  const toggleFav = () => {
    let favPlans = JSON.parse(localStorage.getItem("favPlans")) || [];

    if (fav) {
      favPlans = favPlans.filter((id) => id !== planid);
    } else {
      favPlans.push(planid);
    }

    localStorage.setItem("favPlans", JSON.stringify(favPlans));
    setFav(!fav);
  };

  // 💳 Fake Payment Trigger
  const handlePayment = () => {
    toast.success(`Proceeding to pay ₹${price}`);
  };

  // ⏳ Expiry Preview
  const expiryDate = new Date();
  expiryDate.setMonth(expiryDate.getMonth() + (billing === "monthly" ? 1 : 12));

  if (loading) return <Loader />;

  return (
    <section className="py-20 bg-gray-900 text-white min-h-screen">

      {/* Title */}
      <h2 className="text-center text-4xl font-bold mb-4" data-aos="fade-up">
        {plan.planName} Plan 🚀
      </h2>

      {/* ❤️ Favorite */}
      <div className="flex justify-center mb-4">
        <button onClick={toggleFav}>
          {fav ? (
            <FaHeart className="text-red-500 text-3xl" />
          ) : (
            <FaRegHeart className="text-white text-3xl" />
          )}
        </button>
      </div>

      {/* 💰 Price Toggle */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => handleBilling("monthly")}
          className={`px-4 py-2 rounded ${billing === "monthly" ? "bg-green-500" : "bg-gray-700"}`}
        >
          Monthly
        </button>

        <button
          onClick={() => handleBilling("yearly")}
          className={`px-4 py-2 rounded ${billing === "yearly" ? "bg-green-500" : "bg-gray-700"}`}
        >
          Yearly
        </button>
      </div>

      {/* 💵 Price */}
      <h3 className="text-center text-3xl text-green-400 mb-6">
        ₹{price}
      </h3>

      {/* ⏳ Expiry */}
      <p className="text-center text-yellow-400 mb-6">
        Valid till: {expiryDate.toDateString()}
      </p>

      {/* ⭐ Rating */}
      <div className="flex justify-center text-yellow-400 mb-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <FaStar key={i} />
        ))}
      </div>

      {/* 🔥 Dynamic Features */}
      <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

        {Object.entries(plan).map(([key, value], index) => {
          if (typeof value !== "string") return null;
          if (!key.toLowerCase().includes("service") &&
              !key.toLowerCase().includes("class") &&
              !key.toLowerCase().includes("trainer") &&
              !key.toLowerCase().includes("rooms") &&
              !key.toLowerCase().includes("events")) return null;

          return (
            <div
              key={index}
              className="flex items-center justify-between bg-gray-800 p-4 rounded-lg"
              data-aos="zoom-in"
            >
              <span className="capitalize">{key}</span>

              {value === "Available" ? (
                <TiTick className="text-green-500 text-3xl" />
              ) : (
                <IoClose className="text-red-500 text-3xl" />
              )}
            </div>
          );
        })}
      </div>

     {/* 🎟️ Coupon */}
<div className="flex flex-col items-center mt-10 gap-2">

  <div className="flex gap-3">
    <input
      placeholder="Enter Coupon (SAVE5, SAVE10, SAVE20)"
      value={coupon}
      onChange={(e) =>
        setCoupon(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))
      }
      className="p-2 rounded text-black border"
    />
    <button
      onClick={applyCoupon}
      className="bg-green-500 px-4 py-2 rounded hover:bg-green-600 text-white"
    >
     Apply
    </button>
  </div>
  <p className="text-sm text-gray-400">
    Use: SAVE5 (5%), SAVE10 (10%), SAVE20 (20%)
  </p>
</div>
      {/* 💳 Payment */}
      <div className="flex justify-center mt-6">
        <button
          onClick={handlePayment}
          className="bg-green-500 px-6 py-3 rounded-lg hover:bg-green-600"
        >
          Pay ₹{price}
        </button>
      </div>

      {/* 🔗 Buy */}
      <div className="flex justify-center mt-6">
        <Link
          to={auth?.user ? `/plan-subscribe/${planid}` : "/login"}
          className="bg-red-500 px-6 py-2 rounded"
        >
          Continue
        </Link>
      </div>
    </section>
  );
};

export default PlanDetails;