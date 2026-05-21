import React from "react";

const Loader = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen w-full bg-white">
      
      <div className="w-16 h-16 border-4 border-gray-300 border-t-red-500 rounded-full animate-spin"></div>

      <h3 className="mt-5 text-xl sm:text-2xl md:text-4xl font-semibold text-black">
        Loading...
      </h3>

    </div>
  );
};

export default Loader;