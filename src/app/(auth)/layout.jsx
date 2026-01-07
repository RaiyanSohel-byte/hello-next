import Title from "@/components/Title";
import React from "react";

const AuthLayout = ({ children }) => {
  return (
    <div className="flex">
      <div className="flex-1">{children}</div>
      <div className="flex-2 items-center flex justify-center bg-sky-500 min-h-screen">
        <Title>Welcome To Authentication</Title>
      </div>
    </div>
  );
};

export default AuthLayout;
