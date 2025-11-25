import React from "react";
import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <>
      <div className="min-h-screen flex justify-center items-center">
        <main>
          <Outlet />
        </main>
      </div>
    </>
  );
}
