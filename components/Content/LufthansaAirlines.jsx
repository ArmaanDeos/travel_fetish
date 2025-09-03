import {
  ArrowBigLeft,
  ArrowBigRight,
} from "lucide-react/dist/cjs/lucide-react";
import React from "react";

const LufthansaAirlinesContent = ({ phoneNumber = "+1-866-750-4501" }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 text-gray-800 mb-10">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 leading-snug">
          Fly Smarter, Travel Better — Book Lufthansa Airlines Flights & Explore
          the World.
        </h1>

        {/* Intro Text */}
        <p className="text-base sm:text-lg mb-6 max-w-7xl mx-auto">
          Welcome aboard Lufthansa Airlines — Europe’s largest airline and one
          of the world’s most trusted names in aviation. With more than{" "}
          <strong>100 years of aviation excellence</strong>, Lufthansa connects
          travelers to over <strong>220 destinations worldwide</strong>,
          offering an unmatched combination of comfort, innovation, and German
          efficiency.
          <br />
          <br />
          Whether you're planning an exciting family vacation, a spontaneous
          city getaway, or a crucial business trip, Lufthansa ensures a seamless
          journey from booking to boarding. Our reputation for{" "}
          <strong>
            premium service, cutting-edge technology, and exceptional
            hospitality
          </strong>{" "}
          makes us the preferred choice for millions of travelers every year.
          <br />
          <br />
          This isn’t just another booking page — it’s your gateway to
          discovering the world with Lufthansa. From{" "}
          <strong>New York to Frankfurt</strong>,{" "}
          <strong>Los Angeles to Munich</strong>, and{" "}
          <strong>Dubai to Berlin</strong>, our extensive route network
          guarantees that your dream destination is always within reach.
        </p>

        {/* Content Grid */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1">
          {/* Why Choose Lufthansa */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Why Fly Lufthansa Airlines? Your Journey, Perfected.
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              At Lufthansa, we go beyond simply flying you from one place to
              another — we deliver a <strong>premium travel experience</strong>{" "}
              designed around your comfort, convenience, and peace of mind. Our
              award-winning cabins, world-class inflight entertainment, and
              industry-leading safety standards make us one of the most trusted
              names in global aviation. Whether you're flying for business,
              leisure, or a little bit of both, Lufthansa guarantees a smooth
              journey from the moment you book until the moment you land.
            </p>
          </div>

          {/* Call to Action */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Ready to Take Off? Call Our Dedicated Lufthansa Booking Team
              Today:{" "}
              <a href={`tel:${phoneNumber}`} className="text-red-500">
                {phoneNumber}
              </a>
            </h2>
          </div>

          {/* Lufthansa Advantages */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              The Lufthansa Advantage: Why Millions Choose Us Every Year
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Extensive Global Network:</strong> Lufthansa connects
                  you to over <strong>220+ destinations</strong> across Europe,
                  North America, Asia, and Africa. From{" "}
                  <strong>New York to Munich</strong>,{" "}
                  <strong>Los Angeles to Frankfurt</strong>, and{" "}
                  <strong>Chicago to Zurich</strong>, we make the world
                  accessible at your fingertips.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Cabins Tailored to Your Needs:</strong> Choose from{" "}
                  <strong>Economy Class</strong> for affordability,{" "}
                  <strong>Premium Economy</strong> for extra space,
                  <strong>Business Class</strong> for comfort and priority
                  services, or <strong>Lufthansa First Class</strong> — where
                  luxury reaches an entirely new level with private suites, fine
                  dining, and lounge access.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>World-Class Service & Hospitality:</strong> Our highly
                  trained cabin crew provides{" "}
                  <strong>warm, attentive, and personalized service</strong>,
                  ensuring your journey is enjoyable from start to finish.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Generous Baggage Allowance:</strong> Lufthansa offers
                  one of the most <strong>flexible baggage policies</strong> in
                  the industry. Most fares include free checked baggage, and our
                  premium cabins offer even more allowances, making packing
                  stress-free.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-gray-700 mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Miles & More Loyalty Program:</strong> Earn and redeem
                  miles on flights, hotels, and car rentals worldwide. With
                  Lufthansa’s <strong>Miles & More</strong>, your loyalty is
                  rewarded with free upgrades, priority check-in, and exclusive
                  travel perks.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Journey Section */}
        <div className="max-w-7xl mx-auto col-span-1 mt-6">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2">
            Book Your Lufthansa Flights with Confidence
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            Finding the perfect flight should be simple — and with Lufthansa, it
            is. Use our intuitive booking tools to explore{" "}
            <strong>low fares</strong>, <strong>multi-city itineraries</strong>,
            and premium travel options. If you need personal assistance, our
            travel experts are just one call away at{" "}
            <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
              {phoneNumber}
            </a>
            .
            <br />
            <br />
            Lufthansa’s extensive U.S. routes include departures from{" "}
            <strong>New York (JFK)</strong>, <strong>Los Angeles (LAX)</strong>,{" "}
            <strong>Chicago (ORD)</strong>, <strong>San Francisco (SFO)</strong>
            , and <strong>Miami (MIA)</strong>, connecting you seamlessly to
            European hubs like <strong>Frankfurt, Munich, and Zurich</strong>.
            <br />
            <br />
            With our unmatched reliability, superior comfort, and commitment to
            sustainability, we are redefining modern air travel.
          </p>

          {/* FAQs */}
          <div className="mt-8">
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Frequently Asked Questions
            </h2>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: What is the best time to book a Lufthansa Airlines flight?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: To secure the lowest fares, we recommend booking{" "}
              <strong>2–4 months</strong> in advance. However, Lufthansa often
              offers exclusive last-minute deals and flash sales — making it
              worth checking regularly.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: What is Lufthansa’s baggage allowance?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Most economy fares include at least{" "}
              <strong>1 free checked bag</strong>. Premium Economy, Business,
              and First Class enjoy even more generous allowances. You can
              always verify your specific baggage limits during booking or by
              contacting our dedicated team.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: Does Lufthansa offer direct flights to the USA and Europe?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: Absolutely! Lufthansa operates nonstop flights from{" "}
              <strong>Dubai</strong>, <strong>New York</strong>,{" "}
              <strong>Los Angeles</strong>, <strong>Chicago</strong>, and{" "}
              <strong>Boston</strong>
              to major European hubs including{" "}
              <strong>Frankfurt, Munich, Zurich, Vienna, and Brussels</strong>.
            </p>

            <h3 className="text-md sm:text-lg font-semibold mb-2">
              Q: How can I contact Lufthansa Airlines for booking assistance?
            </h3>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              A: For a personalized booking experience, call us directly at{" "}
              <a href={`tel:${phoneNumber}`} className="text-red-500 underline">
                {phoneNumber}
              </a>
              . Our Lufthansa travel experts are available <strong>24/7</strong>{" "}
              to assist you with reservations, upgrades, special requests, and
              complex itineraries.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default LufthansaAirlinesContent;
