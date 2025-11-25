import React from "react";
import Navbar from "../Components/Navbar";
import { Outlet } from "react-router-dom";
export default function MainLayout() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen w-full flex flex-col px-3 lg:px-10">
        <Outlet />
      </main>
    </>
  );
}
