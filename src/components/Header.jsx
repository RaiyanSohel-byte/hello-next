"use client";
import Link from "next/link";
import React from "react";
import HamburgerMenu from "./HamburgerMenu";
import { usePathname } from "next/navigation";
import NavLink from "./NavLink";

const Header = () => {
  const pathname = usePathname();
  if (pathname.startsWith("/dashboard")) return <></>;
  return (
    <div className="px-4 py-3 border-b border-black flex justify-between items-center">
      <h2 className="text-2xl font-bold">Dev Story</h2>
      <div className="hidden lg:flex justify-center items-center gap-4">
        <NavLink href="/">Home</NavLink>

        <NavLink href="/about">About</NavLink>

        <NavLink href="/stories">Stories</NavLink>

        <NavLink href="/tutorials">Tutorials</NavLink>
      </div>
      <div className="gap-4 hidden lg:flex">
        <NavLink
          href="/login"
          className="bg-black text-white px-4 py-2 rounded-xl font-bold cursor-pointer"
        >
          Login
        </NavLink>
        <NavLink
          href="/register"
          className="border border-black text-black px-4 py-2 rounded-xl font-bold cursor-pointer hover:text-white hover:bg-black transition-all duration-200"
        >
          Register
        </NavLink>
      </div>
      <div className="lg:hidden">
        <HamburgerMenu />
      </div>
    </div>
  );
};

export default Header;
