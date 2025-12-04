import React, { useState } from "react";
import { Menu, X, ArrowRight, Bell, Upload, BookOpen, Grid3X3, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

export default function NavBar({
  isLoggedIn = false,
  username = "User",
  highlight = "",
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white/85 border-b border-gray-200 backdrop-blur fixed top-0 left-0 z-50">
      <div className="max-w-[1200px] mx-auto px-6 py-3 flex items-center justify-between">

       
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-purple-600 flex items-center justify-center">
              <TrendingUp size={18} className="text-white" />
            </div>
            <span className="font-medium text-gray-900">Competency Roadmap</span>
          </Link>
        </div>

       
        {isLoggedIn && (
          <div className="hidden md:flex items-center gap-8 mx-auto">
            <Link
              to="/dashboard"
              className={`flex items-center gap-2 text-gray-700 hover:text-black ${
                highlight === "dashboard" ? "font-bold" : ""
              }`}
            >
              <Grid3X3 size={18} /> Dashboard
            </Link>

            <Link
              to="/upload"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${
                highlight === "upload" ? "bg-gray-200" : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              <Upload size={18} /> Upload
            </Link>

            <Link
              to="/courses"
              className={`flex items-center gap-2 text-gray-700 hover:text-black ${
                highlight === "courses" ? "font-bold" : ""
              }`}
            >
              <BookOpen size={18} /> Courses
            </Link>
          </div>
        )}

       
        <div className="flex items-center gap-6">

          {isLoggedIn ? (
            <>
              <div className="relative cursor-pointer">
                <Bell size={22} className="text-gray-700 hover:text-black" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
              </div>

              <Link to="/profile" className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-blue-700 font-bold text-sm">
                    {username[0].toUpperCase()}
                  </span>
                </div>
                <span className="font-medium text-gray-900">{username}</span>
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-6">
              <Link
                to="/login"
                className="px-4 py-1.5 rounded-full border border-gray-300 bg-white text-gray-900 text-sm hover:bg-black hover:text-white"
              >
                Log In
              </Link>

              <Link
                to="/signup"
                className="px-6 py-2 rounded-full bg-black text-white text-sm font-medium hover:bg-gray-800 flex items-center gap-2"
              >
                Get Started <ArrowRight size={18} />
              </Link>
            </div>
          )}
        </div>

      </div>
    </nav>
  );
}
