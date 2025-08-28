import React from "react";
import { NavLink } from "react-router-dom";
import { Home, PlusCircle, List } from "lucide-react";

function NavBar() {
  return (
    <div className="fixed top-0 left-0 h-screen w-60 bg-slate-800 text-white flex flex-col p-4 shadow-lg z-50">
      {/* App Title */}
      <h1 className="text-2xl font-bold mb-6 text-center">Hobbies App</h1>

      {/* Navigation Links */}
      <nav className="flex flex-col space-y-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex items-center gap-2 p-2 rounded-lg hover:bg-slate-700 transition ${
              isActive ? "bg-slate-700 font-semibold" : ""
            }`
          }
        >
          <Home size={18} /> Dashboard
        </NavLink>

        <NavLink
          to="/create"
          className={({ isActive }) =>
            `flex items-center gap-2 p-2 rounded-lg hover:bg-slate-700 transition ${
              isActive ? "bg-slate-700 font-semibold" : ""
            }`
          }
        >
          <PlusCircle size={18} /> Create Hobby
        </NavLink>

        {/* <NavLink
          to="/hobbies/1"
          className={({ isActive }) =>
            `flex items-center gap-2 p-2 rounded-lg hover:bg-slate-700 transition ${
              isActive ? "bg-slate-700 font-semibold" : ""
            }`
          }
        >
          <List size={18} /> Hobbies Data
        </NavLink> */}
      </nav>
    </div>
  );
}

export default NavBar;
