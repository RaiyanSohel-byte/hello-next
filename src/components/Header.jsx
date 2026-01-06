import Link from "next/link";
import React from "react";
import HamburgerMenu from "./HamburgerMenu";

const Header = () => {
  return (
    <div className="px-4 py-3 border-b border-black flex justify-between items-center">
      <h2 className="text-2xl font-bold">Dev Story</h2>
      <div className="hidden lg:flex justify-center items-center gap-4">
        <Link href="/">Home</Link>

        <Link href="/about">About</Link>

        <Link href="/stories">Stories</Link>

        <Link href="/tutorials">Tutorials</Link>
      </div>
      <div className="gap-4 hidden lg:flex">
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
      <div className="lg:hidden">
        <HamburgerMenu />
      </div>
    </div>
  );
};

export default Header;
