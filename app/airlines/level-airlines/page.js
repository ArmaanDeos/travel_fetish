import WhyFlyLevelUSA from "@/components/Airlines/level/WhyFlyLevel";
import AirlineDestinations from "@/components/DynamicComponents/AirlinesDestination";
import AirlineFAQ from "@/components/DynamicComponents/AirlinesFaqs";
import AirlinesFlightDeals from "@/components/DynamicComponents/AirlinesFlightDeals";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import AirlineTestimonials from "@/components/DynamicComponents/AirlinesTestimonials";
import AirlineTrustBadges from "@/components/DynamicComponents/AirlinesTrustBadges";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";

// ✅ LEVEL Brand Theme
const brandColor = "#FF0000"; // Vibrant red
const airlineName = "LEVEL";

// ✅ SEO Metadata
export const metadata = {
  title:
    "Book LEVEL Airlines | Affordable Transatlantic Flights | Travelfetish®",
  description:
    "Fly with LEVEL's budget-friendly long-haul flights between North America and Europe. Low-cost fares without sacrificing comfort on Airbus A330s.",
  keywords:
    "LEVEL flights, budget transatlantic, Barcelona flights, Paris flights, Boston flights, affordable Europe flights, LEVEL airline deals",
};

// ✅ LEVEL Flight Deals (Top Routes)
const levelDeals = [
  {
    origin: "New York (JFK)",
    destination: "Barcelona (BCN)",
    price: "$299",
    details: "One-way • Basic fare • Seasonal special",
  },
  {
    origin: "Boston (BOS)",
    destination: "Paris (ORY)",
    price: "$319",
    details: "Summer promo • Limited seats",
  },
  {
    origin: "Los Angeles (LAX)",
    destination: "Barcelona (BCN)",
    price: "$349",
    details: "West Coast special • Connecting options",
  },
  {
    origin: "Montreal (YUL)",
    destination: "Paris (CDG)",
    price: "$279",
    details: "Canadian gateway • French connection",
  },
  {
    origin: "San Francisco (SFO)",
    destination: "Barcelona (BCN)",
    price: "$379",
    details: "Tech route • Book 3 months ahead",
  },
];

const LevelPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="LEVEL Booking Assistance"
        primaryBgClass="bg-[#FF0000]"
        textColorClass="text-white"
        buttonColorClass="bg-[#FF0000]"
        buttonTextColorClass="text-white"
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Affordable Transatlantic Flights"
        subheading="LEVEL brings you budget-friendly long-haul flights between North America and Europe with modern Airbus A330 aircraft."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call for LEVEL Deals"
        ctaPhone="+1-866-750-4501"
      />

      {/* Trust Badges */}
      <AirlineTrustBadges airlineName={airlineName} brandColor={brandColor} />

      {/* Destination Grid */}
      <AirlineDestinations airlineName={airlineName} brandColor={brandColor} />

      {/* Flight Deals */}
      <AirlinesFlightDeals
        airlineName={airlineName}
        brandColor={brandColor}
        flightDeals={levelDeals}
      />

      {/* Why Fly LEVEL */}
      <WhyFlyLevelUSA />

      {/* FAQ */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="LEVEL"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Sophia R.",
            location: "Boston, MA 🇺🇸",
            review:
              "Travelfetish found me a $319 LEVEL flight to Paris when everyone else was charging $600+. The premium economy upgrade was worth it!",
          },
          {
            name: "Marc T.",
            location: "Barcelona, Spain 🇪🇸",
            review:
              "As a student, LEVEL's prices let me visit home in NYC often. Travelfetish always gets me the best baggage deals too.",
          },
          {
            name: "Emma L.",
            location: "Montreal, Canada 🇨🇦",
            review:
              "The LEVEL flight to Paris through Travelfetish saved me enough to extend my trip by 3 days. Amazing value!",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal Promo CTA */}
      <AirlinesMobilePromoModal
        airlineName="LEVEL"
        bgColor="bg-[#FF0000]"
        textColor="text-white"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default LevelPage;
