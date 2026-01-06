"use client";
import Link from "next/link";
import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { ImCancelCircle } from "react-icons/im";
const HamburgerMenu = () => {
  const [openMenu, setOpenMenu] = useState(false);
  return (
    <div className="cursor-pointer relative">
      {openMenu ? (
        <ImCancelCircle size={24} onClick={() => setOpenMenu(false)} />
      ) : (
        <GiHamburgerMenu size={24} onClick={() => setOpenMenu(true)} />
      )}
      {openMenu && (
        <div className="absolute top-5 right-5 bg-gray-100 border border-gray-300 text-black p-4 rounded-xl font-bold">
          <div className="flex flex-col">
            <Link href="/">Home</Link>

            <Link href="/about">About</Link>

            <Link href="/stories">Stories</Link>

            <Link href="/tutorials">Tutorials</Link>
          </div>
          <div className="mt-5 flex gap-4">
            <Link
              href="/login"
              className="bg-black text-white px-4 py-2 rounded-xl font-bold cursor-pointer"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="border border-black text-black px-4 py-2 rounded-xl font-bold cursor-pointer hover:text-white hover:bg-black transition-all duration-200"
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default HamburgerMenu;
