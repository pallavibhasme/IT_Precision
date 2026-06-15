import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-xl shadow-lg border-b border-gray-100"
            : "bg-white/95 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>

                {/* Logo container */}
                <div className="relative w-14 h-14 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl p-[2px] shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105">
                  <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                    <img
                      src="/src/assets/IT Logo.png"
                      alt="IT Precision Logo"
                      className="w-9 h-9 object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Brand text */}
              <div className="flex flex-col leading-tight">
                <span className="font-bold text-3xl bg-gradient-to-r from-blue-800 via-purple-800 to-indigo-600 bg-clip-text text-transparent group-hover:from-blue-700 group-hover:via-purple-700 group-hover:to-pink-700 transition-all duration-300">
                  IT Precision
                </span>
                <span className="text-sm text-gray-500 font-medium tracking-wide">
                  Institute of Technology
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="relative group px-5 py-2.5"
                >
                  {isActive(item.path) ? (
                    <>
                      {/* Active state */}
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl opacity-10"></div>
                      <span className="relative font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
                        {item.label}
                      </span>
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"></div>
                    </>
                  ) : (
                    <>
                      {/* Inactive state */}
                      <span className="relative text-gray-700 font-medium group-hover:text-gray-900 transition-colors duration-200">
                        {item.label}
                      </span>
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full group-hover:w-3/4 transition-all duration-300"></div>
                    </>
                  )}
                </Link>
              ))}

              {/* CTA Button */}
              <Link
                to="/enrollment"
                className="ml-6 relative group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-200 to-purple-200 rounded-xl blur-sm opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
                <div className="relative px-6 py-2.5 bg-gradient-to-r from-blue-200 to-purple-200  text-black rounded-xl font-semibold  shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300">
                  <span className="relative z-10">Enroll Now</span>
                </div>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 text-gray-700 hover:bg-gray-100 rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-gradient-to-b from-gray-50 to-white border-t border-gray-100 px-6 py-6 space-y-2 shadow-inner">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="block transform hover:scale-[1.02] transition-transform duration-200"
              >
                {isActive(item.path) ? (
                  <div className="relative overflow-hidden rounded-xl">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-10"></div>
                    <div className="relative px-5 py-3.5">
                      <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
                        {item.label}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="px-5 py-3.5 text-gray-700 font-medium hover:bg-gray-100 rounded-xl transition-all duration-200">
                    {item.label}
                  </div>
                )}
              </Link>
            ))}

            {/* Mobile CTA */}
            <Link
              to="/enrollment"
              className="block mt-4 transform hover:scale-[1.02] transition-transform duration-200"
            >
              <div className="relative overflow-hidden rounded-xl">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 opacity-90"></div>
                <div className="relative px-5 py-3.5 text-white font-semibold text-center shadow-lg">
                  Enroll Now
                </div>
              </div>
            </Link>
          </div>
        </div>
      </nav>

      {/* Spacer to prevent content overlap */}
      <div className="h-20"></div>
    </>
  );
}
