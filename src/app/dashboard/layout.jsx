import Title from "@/components/Title";
import Link from "next/link";
import React from "react";

const DashboardLayout = ({ children }) => {
  return (
    <div>
      <Title>Dashboard</Title>
      <div className="grid grid-cols-12 min-h-screen">
        <div className="col-span-3  border-r-2 px-3">
          <h3 className="text-3xl font-bold">Navigation</h3>
          <div className="flex flex-col gap-3 mt-5">
            <Link
              className="px-4 py-2 bg-gray-200 rounded-xl"
              href="/dashboard/add-story"
            >
              Add Story
            </Link>
            <Link
              className="px-4 py-2 bg-gray-200 rounded-xl"
              href="/dashboard/my-profile"
            >
              My Profile
            </Link>
            <Link
              className="px-4 py-2 bg-gray-200 rounded-xl"
              href="/dashboard/settings"
            >
              Settings
            </Link>
          </div>
        </div>
        <div className="col-span-9">{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;
