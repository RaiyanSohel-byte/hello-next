"use client";
import { useRouter } from "next/navigation";
import React from "react";

const Banner = () => {
  const router = useRouter();
  const handleButtonClick = () => {
    const password = prompt("Enter Your Password");
    if (password === "1234") {
      router.push("/dashboard");
    }
  };
  return (
    <div className="text-center space-y-5">
      <h3 className="text-4xl font-bold">Welcome To Dev Story</h3>
      <button
        onClick={handleButtonClick}
        className="px-4 py-2 bg-black text-white rounded-xl cursor-pointer hover:bg-gray-800 duration-200"
      >
        Share Story
      </button>
    </div>
  );
};

export default Banner;
