"use client";

import { PhoneCall } from "lucide-react";
import Image from "next/image";

const PromotionBanner = () => {
  return (
    <>
      {/* Fixed Top CTA */}
      <div className="mobileCta fixed top-0 left-0 right-0 w-full bg-[#f4df6d] py-3 px-4 z-[999999] shadow-md md:hidden">
        <div className="ctaContent flex items-center justify-center gap-3 max-w-md mx-auto">
          <span className="h-[45px] w-[45px] relative">
            <Image
              src="/images/call-pullu-love.png"
              alt="Phone Ringing"
              fill
              className="animate-[trin_1.5s_linear_infinite] object-contain"
            />
          </span>
          <div className="ctaText text-center text-gray-900 font-medium">
            <p className="text-sm">Call & Get Unpublished Flight Deals</p>
            <a
              href="tel:+1-866-750-4501"
              className="block text-gray-900 font-bold text-3xl"
            >
              +1-866-750-4501
            </a>
          </div>
        </div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="mobileCta fixed bottom-0 left-0 right-0 w-full bg-[#f4df6d] py-3 px-4 z-[999999] shadow-md md:hidden">
        <div className="ctaContent flex items-center justify-center gap-3 max-w-md mx-auto">
          <span className="h-[45px] w-[45px] relative">
            <Image
              src="/images/call-pullu-love.png"
              alt="Phone Ringing"
              fill
              className="animate-[trin_1.5s_linear_infinite] object-contain"
            />
          </span>
          <div className="ctaText text-center text-gray-900 font-medium">
            <p className="text-sm">Call & Get Unpublished Flight Deals</p>
            <a
              href="tel:+1-866-750-4501"
              className="block text-gray-900 font-bold text-3xl"
            >
              +1-866-750-4501
            </a>
          </div>
        </div>
      </div>

      {/* Main Banner */}
      <div className="md:hidden bg-gray-50 p-4 mt-[100px] mb-[100px]">
        <div className="w-full bg-white rounded-xl shadow-lg p-4">
          {/* Header Section */}
          <div className="flex flex-col items-center gap-1 mb-4">
            <Image
              src="/images/expedia-logo.jpg"
              width={200}
              height={80}
              alt="Expedia Logo"
              className="object-contain w-3/4 mb-2"
            />
            <p className="text-black text-lg font-bold uppercase mb-1">
              Expedia Reservation
            </p>
            <p className="text-[#e99e21] text-base font-extrabold uppercase mb-1">
              Un-Published Fares
            </p>
            <p className="text-black text-base font-extrabold uppercase mb-2">
              Saved for Our Callers
            </p>
          </div>

          {/* Main Content */}
          <div className="space-y-3">
            <div className="bg-[#158ea9] p-3 text-white text-center text-sm font-medium rounded-lg">
              We also provide support for Expedia Customers
            </div>

            <div className="p-2 text-center text-sm font-medium">
              New Reservations, Changes, Cancellations & Customer Services
            </div>
          </div>

          <h2 className="text-center text-[#2461b1] text-lg font-extrabold mt-3">
            No Hold Time
          </h2>

          <a
            href="tel:+1-866-750-4501"
            className="flex items-center justify-center gap-2 mt-3 bg-[#0a3965] text-white px-3 py-2 rounded-lg hover:bg-[#ff7b1a] transition-colors"
          >
            <PhoneCall className="w-5 h-5" />
            <span className="text-lg font-bold">+1-866-750-4501</span>
          </a>
        </div>
      </div>

      {/* Animation Style */}
      <style jsx>{`
        @keyframes trin {
          0%,
          20%,
          32%,
          44%,
          56%,
          68%,
          80% {
            transform: rotate(0deg);
          }
          23%,
          35%,
          47%,
          59%,
          71% {
            transform: rotate(15deg);
          }
          26%,
          38%,
          50%,
          62%,
          74% {
            transform: rotate(0deg);
          }
          29%,
          41%,
          53%,
          65%,
          77% {
            transform: rotate(-15deg);
          }
        }
      `}</style>
    </>
  );
};

export default PromotionBanner;
