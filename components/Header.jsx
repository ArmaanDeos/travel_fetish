"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaPhone,
  FaEnvelope,
  FaBars,
  FaTimes,
  FaPhoneSquareAlt,
  FaLocationArrow,
  FaChevronDown,
  FaPhoneAlt,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(null);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null);
  const menuRef = useRef(null);
  const dropdownRef = useRef(null);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about-us" },
    { name: "Contact Us", href: "/contact-us" },
    { name: "Flight Deals", href: "/airlines" }, // ✅ Converted to a direct link
    { name: "Faqs", href: "/faqs" },
  ];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(null);
      }
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
        setMobileDropdownOpen(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-[60] bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 md:py-1 flex justify-between items-center">
          <Link href="/" className="flex items-center flex-1">
            <Image
              src="/images/logo-new.png"
              alt="Travelfetish Logo"
              width={180}
              height={50}
              className="w-auto h-10 md:h-12 object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex gap-6 text-dark relative"
            ref={dropdownRef}
          >
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="hover:text-success transition-colors duration-300 text-lg"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Call Button */}
          <div className="flex-1 flex items-center justify-end">
            <Link
              href="tel:+1-866-750-4501"
              className="hidden lg:flex items-center gap-3 group relative overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl"
                initial={{ x: "-100%" }}
                whileHover={{ x: 0 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
              <div className="relative z-10 flex items-center gap-3 px-5 py-3">
                <motion.div
                  className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
                  animate={{
                    boxShadow: [
                      "0 0 0 0 rgba(255,255,255,0.7)",
                      "0 0 0 10px rgba(255,255,255,0)",
                    ],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    ease: "easeOut",
                  }}
                >
                  <FaPhoneAlt className="text-success text-xl" />
                </motion.div>
                <div className="text-success">
                  <motion.div
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="flex flex-col"
                  >
                    <span className="text-sm font-medium opacity-90">
                      24/7 Customer Support
                    </span>
                    <span className="text-lg font-bold tracking-wide">
                      +1-866-750-4501
                    </span>
                  </motion.div>
                </div>
                <motion.div
                  initial={{ x: 0 }}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    className="text-white"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </motion.div>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {/* Mobile Call Button */}
            <Link
              href="tel:+1-866-750-4501"
              className="flex md:hidden gap-2 items-center border-2 border-success px-3 py-2 rounded-md hover:scale-105"
            >
              <FaPhoneSquareAlt className="text-success w-5 h-5" />
              <span className="font-semibold text-dark text-sm">Call Now</span>
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="text-primary text-xl xl:hidden"
              onClick={() => setMenuOpen(true)}
            >
              <FaBars />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Side Panel */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-[100]"
            />
            <motion.aside
              ref={menuRef}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed top-0 right-0 w-[300px] h-full bg-gray-900 text-white z-[110] shadow-xl p-6 flex flex-col"
            >
              <div className="flex justify-between items-center mb-6">
                <Link href="/" onClick={() => setMenuOpen(false)}>
                  <Image
                    src="/images/logo-new.png"
                    alt="Travelfetish Logo"
                    width={160}
                    height={45}
                    className="w-auto h-10 object-contain"
                  />
                </Link>
                <FaTimes
                  className="text-2xl cursor-pointer hover:text-[#FFB400]"
                  onClick={() => setMenuOpen(false)}
                />
              </div>

              {/* Mobile Navigation */}
              <nav className="flex flex-col gap-4 text-lg">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="hover:text-[#FFB400] transition-colors font-heading"
                  >
                    {item.name}
                  </Link>
                ))}

                <hr className="my-4 border-gray-600" />

                <div className="mt-4 font-heading">
                  <h3 className="text-md font-semibold mb-2">Agency Info</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <FaPhoneSquareAlt className="text-success" />
                      +1-866-750-4501
                    </li>
                    <li className="flex items-center gap-2">
                      <FaEnvelope className="text-success" />
                      info@travelfetish.online
                    </li>
                    <li className="flex items-center gap-2">
                      <FaLocationArrow className="text-success" />
                      221 16th St NE, Naples, FL 34120, USA
                    </li>
                  </ul>
                </div>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
