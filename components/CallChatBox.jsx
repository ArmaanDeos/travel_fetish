"use client";
import { useState } from "react";

export default function CallBox() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Call Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-accent to-success hover:from-blue-600 hover:to-accent text-white font-medium px-5 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-success  focus:ring-opacity-50"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
          Call Support
        </button>
      )}

      {/* Call Box (Modern Card) */}
      {open && (
        <div className="bg-white backdrop-blur-sm bg-opacity-90 shadow-2xl rounded-xl w-80 overflow-hidden border border-gray-100 animate-fade-in">
          {/* Header */}
          <div className="bg-accent  p-4 text-white">
            <div className="flex justify-between items-center">
              <h4 className="font-bold text-lg">24/7 Support</h4>
              <button
                onClick={() => setOpen(false)}
                className="text-white hover:text-blue-200 text-xl transition"
              >
                &times;
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="p-4">
            <p className="text-gray-600 mb-4 text-sm leading-relaxed">
              Our travel experts are available 24/7 for immediate assistance
              with bookings, cancellations, and changes.
            </p>

            {/* Call Button (Primary CTA) */}
            <a
              href="tel:+1-866-750-4501"
              className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-2.5 px-4 rounded-lg transition-all duration-300 transform hover:scale-[1.02] shadow hover:shadow-md w-full"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              Call Now: +1-866-750-4501
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
