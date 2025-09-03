import { ArrowBigRight } from "lucide-react/dist/cjs/lucide-react";
import React from "react";

const EmiratesAirlinesContent = ({ phoneNumber = "+1-866-750-4501" }) => {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 text-gray-800 mb-12">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 leading-snug text-[#D71920]">
          Fly Beyond with Emirates Airlines – Book Luxury Flights & Exclusive
          Deals
        </h1>

        {/* Intro */}
        <p className="text-base sm:text-lg mb-6 leading-relaxed">
          Emirates Airlines is not just an airline; it’s a symbol of luxury,
          comfort, and innovation. Headquartered in Dubai, Emirates is one of
          the world’s leading premium carriers, known for redefining air travel
          with world-class hospitality, cutting-edge entertainment systems, and
          an extensive global network connecting over{" "}
          <strong>150+ destinations</strong>
          across six continents.
          <br />
          Whether you’re flying for business, leisure, or a family vacation,
          Emirates ensures every journey is an unforgettable experience. From
          award-winning onboard services to flexible fares and seamless
          connections through Dubai International Airport, we go above and
          beyond to deliver a travel experience like no other.
        </p>

        {/* Section 1: Why Choose Emirates */}
        <div className="grid gap-6 sm:gap-8 md:grid-cols-1">
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-3 text-[#D71920]">
              Why Choose Emirates Airlines? A Journey Like No Other.
            </h2>
            <p className="mb-4 text-sm sm:text-base leading-relaxed">
              Emirates has consistently ranked among the best airlines globally,
              thanks to its relentless commitment to innovation, comfort, and
              premium service. Whether you're relaxing in spacious economy
              seating, enjoying the extra comfort of business class, or
              indulging in First Class private suites, Emirates takes your
              travel experience to a whole new level.
              <br />
              Our dedicated team of travel experts is ready to assist you with
              every detail — from seat selection to custom itineraries and
              exclusive promotions. You deserve a journey where luxury meets
              convenience, and Emirates delivers exactly that.
            </p>
          </div>

          {/* Call-to-Action */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-2">
              Ready to Fly the Emirates Way? Speak with an Expert Today:{" "}
              <a
                href={`tel:${phoneNumber}`}
                className="text-[#D71920] underline"
              >
                {phoneNumber}
              </a>
            </h2>
          </div>

          {/* Section 2: Emirates Advantage */}
          <div>
            <h2 className="text-lg sm:text-2xl font-semibold mb-3 text-[#D71920]">
              The Emirates Advantage: Where Luxury Meets Innovation
            </h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-[#D71920] mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Unparalleled Global Reach:</strong> Emirates operates
                  a vast network covering major destinations in Europe, Asia,
                  North America, Africa, and Oceania. Whether you’re planning a
                  quick trip to Paris or a long-haul journey to Sydney, Emirates
                  gets you there with ease and style.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-[#D71920] mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>A Class for Every Traveler:</strong> Choose from
                  spacious Economy, luxurious Business Class, or First Class
                  private suites featuring sliding doors, gourmet dining, and
                  onboard lounges.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-[#D71920] mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>State-of-the-Art Inflight Entertainment:</strong> With
                  Emirates’ award-winning ICE system, enjoy 5,000+ channels of
                  movies, TV shows, live sports, and music to make your journey
                  more enjoyable.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-[#D71920] mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Gourmet Dining at 40,000 Feet:</strong> Enjoy
                  chef-curated menus featuring global cuisines paired with
                  premium wines, making every meal an experience worth savoring.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <ArrowBigRight className="w-5 h-5 flex-shrink-0 text-[#D71920] mt-1" />
                <span className="text-gray-700 text-base leading-relaxed">
                  <strong>Skywards Loyalty Program:</strong> Earn miles on every
                  journey and unlock exclusive upgrades, lounge access, and
                  rewards with Emirates Skywards.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Section 3: Booking Made Easy */}
        <div className="max-w-7xl mx-auto col-span-1 mt-10">
          <h2 className="text-lg sm:text-2xl font-semibold mb-2 text-[#D71920]">
            Plan, Book & Fly – Your Seamless Emirates Journey
          </h2>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            With Emirates, booking flights is effortless. Use our intuitive
            booking tools to compare fares, select your preferred cabin, and
            secure the best deals instantly. For last-minute flights, special
            offers, or group bookings, our expert team is just a call away.
            <br />
            Whether you're exploring Dubai’s breathtaking skyline, planning a
            romantic escape to the Maldives, or preparing for a business meeting
            in New York, Emirates has customized solutions to match your needs.
          </p>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            <strong className="text-[#D71920]">
              Don’t wait! Call our Emirates Booking Desk today:{" "}
            </strong>
            <a href={`tel:${phoneNumber}`} className="text-[#D71920] underline">
              {phoneNumber}
            </a>
          </p>
        </div>

        {/* FAQ Section */}
        <div className="mt-10">
          <h2 className="text-lg sm:text-2xl font-semibold mb-3 text-[#D71920]">
            Frequently Asked Questions – Emirates Airlines
          </h2>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q1: What is the best time to book Emirates flights?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Emirates recommends booking at least <strong>6-8 weeks</strong>{" "}
            in advance to get the lowest fares. However, our last-minute deals
            are ideal for spontaneous travelers.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q2: How much baggage allowance does Emirates offer?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Emirates provides one of the most generous baggage policies in
            the industry. Economy passengers enjoy up to <strong>30kg</strong>{" "}
            of checked baggage, while Business and First Class flyers can take
            up to
            <strong> 40kg+</strong>.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q3: Does Emirates offer Wi-Fi onboard?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Absolutely! Emirates offers high-speed Wi-Fi on most flights,
            allowing you to stay connected with family, friends, and work even
            at 40,000 feet.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q4: How do I join Emirates Skywards?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Joining Emirates Skywards is free and simple. Sign up on the
            Emirates website to start earning miles and redeeming rewards on
            flights, hotels, and more.
          </p>

          <h3 className="text-md sm:text-lg font-semibold mb-2">
            Q5: Can I book multi-city trips with Emirates?
          </h3>
          <p className="mb-4 text-sm sm:text-base leading-relaxed">
            A: Yes! Emirates’ flexible booking options allow you to plan
            multi-city journeys with ease. Our experts are here to assist you in
            creating customized travel itineraries.
          </p>
        </div>
      </section>
    </>
  );
};

export default EmiratesAirlinesContent;
