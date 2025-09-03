import {
  ArrowBigLeft,
  ArrowBigRight,
} from "lucide-react/dist/cjs/lucide-react";
import React from "react";

const SaudiaAirlinesContent = ({ phoneNumber = "+1-866-750-4501" }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 text-gray-800 mb-10">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
          Fly with Excellence — Book Saudia Airlines Flights & Exclusive Deals
          with TravelFetish
        </h1>

        {/* Intro Text */}
        <p className="text-base sm:text-lg mb-6 max-w-7xl mx-auto">
          Welcome to <strong>Saudia Airlines</strong> — the flag carrier of the
          Kingdom of Saudi Arabia and one of the fastest-growing airlines in the
          world. With a proud legacy dating back to <strong>1945</strong>,
          Saudia has been connecting travelers to
          <strong>120+ destinations worldwide</strong>, offering unmatched
          hospitality, exceptional comfort, and a seamless flying experience.
          <br />
          <br />
          At <strong>TravelFetish</strong>, we make your Saudia Airlines flight
          booking simple, affordable, and stress-free. Whether you're traveling
          for{" "}
          <strong>
            business, leisure, or religious pilgrimage (Hajj & Umrah)
          </strong>
          , we ensure the best fares, priority booking assistance, and
          personalized customer support.
          <br />
          <br />
          With Saudia’s modern fleet, award-winning service, and commitment to
          comfort, you’ll enjoy a travel experience like no other — from **New
          York to Jeddah**, **Los Angeles to Riyadh**, and **London to Dubai**.
        </p>

        {/* Content Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1">
          {/* Why Choose Saudia Airlines */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Fly Saudia Airlines with TravelFetish?
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              At <strong>Saudia Airlines</strong>, the focus goes beyond simply
              flying you from one destination to another. We deliver a{" "}
              <strong>premium travel experience</strong> designed for comfort,
              convenience, and reliability. Partnering with{" "}
              <strong>TravelFetish</strong> means you get **exclusive deals**,
              priority assistance, and a hassle-free booking process — making
              your journey smooth from start to finish.
            </p>
          </div>

          {/* Call to Action */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Book Your Saudia Airlines Flight Today — Call TravelFetish:
              <a href={`tel:${phoneNumber}`} className="text-red-500 ml-1">
                {phoneNumber}
              </a>
            </h2>
          </div>

          {/* Saudia Advantages */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              The Saudia Advantage — What Makes Us Different
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Expansive Global Network:</strong> Saudia connects you
                  to
                  <strong> 120+ international destinations</strong> including
                  the USA, Europe, Asia, the Middle East, and Africa. Popular
                  routes include <strong>New York → Jeddah</strong>,{" "}
                  <strong>Washington → Riyadh</strong>, and{" "}
                  <strong>Los Angeles → Dubai</strong>.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Cabins Designed for Every Traveler:</strong> Choose
                  from
                  <strong> Guest Class (Economy)</strong> for affordable fares,
                  <strong> Business Class</strong> for extra comfort, or
                  <strong> First Class Suites</strong> — offering **luxury sky
                  lounges, fine dining, and personal space**.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Hajj & Umrah Excellence:</strong> Saudia Airlines is a
                  top choice for religious travelers, offering special services,
                  flexible bookings, and extra baggage allowances for pilgrims
                  heading to Makkah and Madinah.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Generous Baggage Policy:</strong> Enjoy up to
                  <strong> 2 free checked bags</strong> on most routes, plus
                  additional benefits for Business and First Class travelers.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Alfursan Loyalty Program:</strong> Earn miles, enjoy
                  upgrades, priority check-in, and exclusive discounts. Frequent
                  travelers benefit from free lounge access and faster boarding.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Booking with TravelFetish */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Book Your Saudia Flights with TravelFetish — Stress-Free and
            Affordable
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            At <strong>TravelFetish</strong>, we make booking Saudia Airlines
            flights quick and seamless. Our team of experienced agents helps you
            find the **lowest fares**, manage **multi-city itineraries**, and
            get **exclusive deals** that aren’t available elsewhere.
            <br />
            <br />
            Call our 24/7 booking desk at
            <a
              href={`tel:${phoneNumber}`}
              className="text-red-500 underline ml-1"
            >
              {phoneNumber}
            </a>
            and let us handle your travel arrangements.
          </p>

          {/* FAQs */}
          <div className="mt-8">
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Frequently Asked Questions — Saudia Airlines & TravelFetish
            </h2>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: What is the best time to book a Saudia Airlines flight?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: To get the **best deals**, we recommend booking at least
              <strong> 6–8 weeks in advance</strong>. However, through{" "}
              <strong>TravelFetish</strong>, you’ll also have access to
              **exclusive last-minute offers** and flash sales.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: Does Saudia Airlines allow extra baggage for Hajj & Umrah?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Yes! Saudia offers **special baggage allowances** for pilgrims
              traveling to Makkah and Madinah. You can confirm your specific
              limits by calling us at
              <a
                href={`tel:${phoneNumber}`}
                className="text-red-500 underline ml-1"
              >
                {phoneNumber}
              </a>
              .
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: Does Saudia offer direct flights to the USA and Europe?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Absolutely! Saudia operates **nonstop flights** from
              <strong> New York (JFK)</strong>,{" "}
              <strong>Washington D.C. (IAD)</strong>, and{" "}
              <strong>Los Angeles (LAX)</strong> to Jeddah and Riyadh, plus
              seamless connections to major European hubs.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: How can I book Saudia Airlines tickets through TravelFetish?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Booking is easy! Just call us at
              <a
                href={`tel:${phoneNumber}`}
                className="text-red-500 underline ml-1"
              >
                {phoneNumber}
              </a>
              and our Saudia booking experts will handle everything — from
              reservations to upgrades, special requests, and group travel.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default SaudiaAirlinesContent;
