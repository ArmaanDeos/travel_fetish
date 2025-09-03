import Link from "next/link";
import {
  FaShieldAlt,
  FaGlobeAmericas,
  FaHeadset,
  FaHandshake,
  FaTags,
  FaUserFriends,
  FaPlane,
  FaChartLine,
  FaHeart,
} from "react-icons/fa";

export default function AboutUs() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-accent to-primary text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-32 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Elevating Travel Experiences
            </h1>
            <p className="text-xl md:text-2xl opacity-90">
              At TravelFetish, we don't just book trips - we create
              unforgettable journeys with personalized service, exclusive deals,
              and 24/7 support.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Our Story */}
        <section className="mb-20">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 order-2 lg:order-1">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Our Humble Beginnings
              </h2>
              <p className="text-gray-600 mb-4 text-lg">
                What started as a small team of travel enthusiasts in 2010 has
                grown into one of North America's most trusted travel agencies.
                TravelFetish was founded on the principle that travel should be
                accessible, affordable, and absolutely stress-free.
              </p>
              <p className="text-gray-600 mb-4 text-lg">
                Over the past decade, we've helped over 2 million customers
                discover the world while maintaining our commitment to
                personalized service. Unlike faceless online portals, we combine
                cutting-edge technology with real human expertise.
              </p>
              <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
                <p className="text-blue-800 font-medium italic">
                  "Our success isn't measured in bookings, but in the stories
                  our customers share about their unforgettable journeys."
                </p>
              </div>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <img
                src="/images/client-bg.jpg"
                alt="TravelFetish team helping travelers"
                className="rounded-2xl shadow-xl w-full"
              />
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mb-20 bg-gray-50 rounded-2xl p-12 shadow-inner">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="p-4">
              <FaPlane className="text-4xl text-success mx-auto mb-4" />
              <h3 className="text-4xl font-bold text-gray-800 mb-2">12+</h3>
              <p className="text-gray-600">Years in Business</p>
            </div>
            <div className="p-4">
              <FaUserFriends className="text-4xl text-success mx-auto mb-4" />
              <h3 className="text-4xl font-bold text-gray-800 mb-2">2M+</h3>
              <p className="text-gray-600">Happy Travelers</p>
            </div>
            <div className="p-4">
              <FaGlobeAmericas className="text-4xl text-success mx-auto mb-4" />
              <h3 className="text-4xl font-bold text-gray-800 mb-2">150+</h3>
              <p className="text-gray-600">Countries Covered</p>
            </div>
            <div className="p-4">
              <FaChartLine className="text-4xl text-success mx-auto mb-4" />
              <h3 className="text-4xl font-bold text-gray-800 mb-2">98%</h3>
              <p className="text-gray-600">Customer Satisfaction</p>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Our Core Values
          </h2>
          <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto mb-16">
            These principles guide every decision we make and every interaction
            we have
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <FaHandshake className="text-2xl text-success" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">
                Integrity First
              </h3>
              <p className="text-gray-600">
                We're transparent about pricing and policies. No hidden fees, no
                surprises - just honest advice you can trust.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <FaHeart className="text-2xl text-success" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">
                Customer Obsession
              </h3>
              <p className="text-gray-600">
                Your satisfaction isn't just our goal - it's our obsession. We
                go above and beyond to make your travel dreams a reality.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <FaTags className="text-2xl text-success" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">
                Value Creation
              </h3>
              <p className="text-gray-600">
                We constantly negotiate with partners to bring you exclusive
                deals and perks you won't find elsewhere.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-20 bg-blue-50 rounded-2xl p-12">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <img
                src="/images/call-center.jpg"
                alt="TravelFetish travel experts"
                className="rounded-2xl shadow-lg w-full"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Meet Our Travel Experts
              </h2>
              <p className="text-gray-600 mb-4 text-lg">
                Our team isn't just knowledgeable - they're passionate travelers
                themselves. Each agent averages 15+ years of industry experience
                and completes 200+ hours of annual training.
              </p>
              <p className="text-gray-600 mb-4 text-lg">
                Whether you need advice on hidden gems, help with complex
                itineraries, or last-minute changes, our experts treat every
                trip as if it were their own.
              </p>
              <div className="mt-8">
                <Link
                  href="/contact-us"
                  className="inline-block bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition"
                >
                  Connect With Our Team
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-accent to-blue-700 text-white rounded-2xl p-12 text-center shadow-xl">
          <h2 className="text-3xl font-bold mb-6">
            Ready to Experience the TravelFetish Difference?
          </h2>
          <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
            Let us handle the details while you focus on making memories. Our
            travel experts are standing by to craft your perfect getaway.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact-us"
              className="bg-white text-blue-700 font-bold py-3 px-8 rounded-lg hover:bg-blue-100 transition"
            >
              Get a Free Quote
            </Link>
            <a
              href="tel:+1-866-750-4501"
              className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white hover:text-blue-700 transition"
            >
              Call Our Experts
            </a>
          </div>
        </section>
      </div>
    </>
  );
}
