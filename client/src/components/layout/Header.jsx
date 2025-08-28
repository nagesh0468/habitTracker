import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { UserCircle } from "lucide-react"; // icon

function Header() {
  const { logOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logOut();
    navigate("/");
  };

  return (
    <div className="flex fixed top-0 left-0 right-0 z-50 justify-end items-center px-6 py-4 bg-white shadow-md" style={{ marginLeft: '240px'}} >
      {/* <h1 className="text-2xl font-bold text-slate-800">Hobbies App</h1> */}

      <div className="flex items-center gap-4">
        <UserCircle size={32} className="text-slate-600" /> 
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg shadow"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Header;
