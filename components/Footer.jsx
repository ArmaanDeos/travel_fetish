"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Send, AlertTriangle } from "lucide-react";

export default function Footer() {
  const navItems = [
    { href: "/", label: "Home" },
    { href: "/about-us", label: "About Us" },
    { href: "/contact-us", label: "Contact" },
    { href: "/faqs", label: "FAQs" },
  ];

  const legalLinks = [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms-conditions", label: "Terms & Conditions" },
    { href: "/disclaimer", label: "Disclaimer" },
    {
      href: "/refund-policy",
      label: "Refund Policy",
    },
    {
      href: "/cancellation-policy",
      label: "Cancellation Policy",
    },
  ];

  return (
    <footer className="relative bg-gray-900 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute -top-20 -left-20 w-[300px] h-[300px] bg-primary rounded-full blur-3xl"></div>
      <div className="absolute -bottom-10 -right-10 w-[250px] h-[250px] bg-purple-500/20 rounded-full blur-2xl"></div>
      <div className="absolute inset-0 bg-[url('/images/footer-map.png')] bg-cover bg-center "></div>

      {/* Main Footer Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-4 gap-12 z-10">
        {/* Brand & Info */}
        <div className="space-y-6">
          <Image
            src="/images/logo-new.png"
            alt="TravelFetish Logo"
            width={160}
            height={50}
            className="hover:scale-105 transition-transform duration-300"
          />

          <p className="text-sm text-gray-300 leading-relaxed">
            TravelFetish is your go-to platform for seamless flight bookings,
            last-minute deals, and curated travel experiences. We partner with
            trusted suppliers to deliver the best airfare savings globally.
          </p>

          <div className="space-y-4 text-gray-300">
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-accent rounded-full mt-0.5">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <p className="text-sm">221 16th St NE, Naples, FL 34120, USA</p>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2 bg-accent rounded-full">
                <Phone className="w-4 h-4 text-white" />
              </div>
              <a
                href="tel:+1-866-750-4501"
                className="hover:text-success font-medium text-sm transition duration-300"
              >
                +1-866-750-4501
              </a>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2 bg-accent rounded-full">
                <Mail className="w-4 h-4 text-white" />
              </div>
              <a
                href="mailto:info@travelfetish.online"
                className="hover:text-success font-medium text-sm transition duration-300"
              >
                info@travelfetish.online
              </a>
            </div>
          </div>
        </div>

        {/* Navigation and Legal */}
        <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-lg font-bold mb-6 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-accent">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    target={item?.target}
                    className="hover:text-success transition duration-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-accent">
              Legal Links
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-success transition duration-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-bold mb-6 relative pb-2 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-0.5 after:bg-accent">
            Stay Updated
          </h3>
          <p className="text-sm text-gray-300 mb-6 leading-relaxed">
            Subscribe to get exclusive flight deals, destination inspiration,
            and travel tips from TravelFetish in your inbox.
          </p>
          <form className="flex flex-col space-y-4">
            <div className="relative">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-5 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-success"
              />
              <Send className="absolute right-3 top-3.5 w-4 h-4 text-gray-300" />
            </div>
            <button
              type="submit"
              className="bg-success hover:bg-success/90 text-white font-semibold py-3 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Subscribe Now</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Disclaimer Section */}
      <div className="relative bg-blue-900 py-8 z-10 border-t border-blue-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-blue-800 p-6 rounded-lg">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold mb-2 text-white">
                  Important Disclaimer
                </h4>
                <p className="text-xs text-gray-300 leading-relaxed">
                  TravelFetish is an independent travel agency not affiliated
                  with any government or airline. We collaborate with
                  third-party suppliers to offer competitive travel services.
                  All bookings are subject to availability. TravelFetish is not
                  liable for schedule changes, cancellations, or service delays
                  by third parties.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="relative bg-blue-950 text-center py-5 text-xs border-t border-blue-800 z-10">
        <div className="max-w-7xl mx-auto px-6 text-gray-400">
          © {new Date().getFullYear()} TravelFetish. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
