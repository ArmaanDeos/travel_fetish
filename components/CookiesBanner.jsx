"use client";

import { useEffect, useState } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleConsent = (accepted) => {
    localStorage.setItem("cookieConsent", accepted ? "accepted" : "rejected");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 p-4 sm:p-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-sm text-gray-800">
          We use cookies to enhance your experience, analyze traffic, and show
          personalized offers.{" "}
          <a href="/privacy-policy" className="text-blue-600 underline">
            Learn more
          </a>
          .
        </p>
        <div className="flex gap-2 mt-2 sm:mt-0">
          <button
            onClick={() => handleConsent(false)}
            className="px-4 py-2 text-sm text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg"
          >
            Reject
          </button>
          <button
            onClick={() => handleConsent(true)}
            className="px-4 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
