import React from "react";
import NavBar from "../nav/NavBar";
import { Outlet } from "react-router-dom";
import Header from "./Header";

function LayoutComponent() {
  return (
    <div className="flex">
      <NavBar />
      {/* Main content shifted by sidebar width */}
      <div className="flex-1 ml-60 p-6 bg-gray-100 min-h-screen">
        <Header/>
        <Outlet />
      </div>
    </div>
  );
}

export default LayoutComponent;
