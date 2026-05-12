import React, { useState, useEffect } from "react";
import { Menu, X, Search, Heart, User } from "lucide-react";
import { Link } from "react-router-dom";
import { logoWhite } from "../assets/images";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Listings", path: "/listings" },
  { label: "Places", path: "/places" },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#191e25] shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-[80px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img
              src={logoWhite}
              alt="ListOn"
              className="h-8 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                className="text-white/90 hover:text-white text-sm font-medium transition-colors duration-200 relative group"
                style={{ fontFamily: "'Wix Madefor Display', sans-serif" }}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#f84525] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button className="text-white/80 hover:text-white transition-colors p-2">
              <Search size={18} />
            </button>
            <button className="text-white/80 hover:text-white transition-colors p-2">
              <Heart size={18} />
            </button>
            <Link
              to="/signin"
              className="flex items-center gap-1.5 text-white/80 hover:text-white transition-colors p-2"
              style={{ fontFamily: "'Wix Madefor Display', sans-serif" }}
            >
              <User size={18} />
              <span className="text-sm">Sign In</span>
            </Link>
            <Link
              to="/signup"
              className="bg-[#f84525] hover:bg-[#e03e1f] text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-[#f84525]/30"
              style={{ fontFamily: "'Wix Madefor Display', sans-serif" }}
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu with animation */}
      <div
        className={`lg:hidden bg-[#191e25] border-t border-white/10 overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className="text-white/90 hover:text-white py-2.5 px-3 rounded-lg hover:bg-white/10 transition-colors text-sm font-medium"
              style={{ fontFamily: "'Wix Madefor Display', sans-serif" }}
              onClick={closeMobileMenu}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-white/10 flex gap-3">
            <Link
              to="/signin"
              className="flex-1 text-center border border-white/30 text-white py-2.5 rounded-full text-sm"
              style={{ fontFamily: "'Wix Madefor Display', sans-serif" }}
              onClick={closeMobileMenu}
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className="flex-1 text-center bg-[#f84525] text-white py-2.5 rounded-full text-sm"
              style={{ fontFamily: "'Wix Madefor Display', sans-serif" }}
              onClick={closeMobileMenu}
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}