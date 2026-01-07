import Title from "@/components/Title";
import Link from "next/link";
import React from "react";

const NotFound = () => {
  return (
    <div className="text-center">
      <Title>Not Found</Title>
      <Link href={`/`} className="underline">
        Go To Home
      </Link>
    </div>
  );
};

export default NotFound;
