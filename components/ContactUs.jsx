"use client";

import { useState } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCheckCircle,
} from "react-icons/fa";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 5000);
  };

  return (
    <>
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-accent to-primary text-light">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">
            Contact Us
          </h1>
          <p className="text-xl md:text-2xl opacity-90 font-subheading">
            Have questions or need help with a booking? We’re here 24/7.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent" />
      </div>

      {/* Contact Details + Form */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-6 text-neutral">
          <div className="bg-gray-50 p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold text-primary mb-4 font-heading">
              Get in Touch
            </h2>
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-accent" />
                <span>
                  Call Us: <strong>+1-866-750-4501</strong>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <FaEnvelope className="text-accent" />
                <span>
                  Email:{" "}
                  <a
                    href="mailto:info@travelfetish.online"
                    className="text-accent hover:underline"
                  >
                    info@travelfetish.online
                  </a>
                </span>
              </div>
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-accent mt-1" />
                <span>Address: 221 16th St NE, Naples, FL 34120, USA</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg shadow text-sm">
            <p>
              Prefer instant support?{" "}
              <a
                href="tel:+1-866-750-4501"
                className="text-accent font-semibold hover:underline"
              >
                Call now for immediate flight booking assistance
              </a>
              .
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white p-6 md:p-8 rounded-lg shadow">
          <h2 className="text-2xl font-bold text-primary mb-6 font-heading">
            Send a Message
          </h2>
          {submitted ? (
            <div className="flex items-start gap-3 text-green-600 bg-green-50 p-4 rounded">
              <FaCheckCircle className="mt-1" />
              <span>
                Your response has been sent. <br />
                For faster service and instant flight booking,{" "}
                <a
                  href="tel:+1-866-750-4501"
                  className="text-accent font-semibold underline hover:text-accent/80"
                >
                  call us now at +1-866-750-4501
                </a>
                . Our agents are available 24/7!
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <div>
                <label className="block mb-1 font-medium text-neutral-700">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium text-neutral-700">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <div>
                <label className="block mb-1 font-medium text-neutral-700">
                  Message
                </label>
                <textarea
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  rows="4"
                  className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
              <button
                type="submit"
                className="bg-accent text-white px-6 py-2 rounded hover:bg-accent/90 transition-all"
              >
                Submit
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Map */}
      <div className="w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.8410648407016!2d-81.57764542472928!3d26.234353277058045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88db0116c23d8bff%3A0xeb748f12d52f2ad6!2s221%2016th%20St%20NE%2C%20Naples%2C%20FL%2034120%2C%20USA!5e0!3m2!1sen!2sin!4v1752577025933!5m2!1sen!2sin"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="rounded-xl shadow-md"
        ></iframe>
      </div>
    </>
  );
}
