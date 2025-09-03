import WhyFlyHainanAirlinesUSA from "@/components/Airlines/hainan/WhyFlyHainan";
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

// ✅ Hainan Airlines Brand Theme
const brandColor = "#D71920";
const airlineName = "Hainan Airlines";

// ✅ SEO Metadata
export const metadata = {
  title: "Book Hainan Airlines Flights | Travelfetish® China & Asia Deals",
  description:
    "Fly with Hainan Airlines from the USA to China and Asia. Experience premium service, modern aircraft, and seamless flights to Beijing, Shanghai, and beyond.",
  keywords:
    "Hainan Airlines USA, Hainan Airlines booking, Flights to China, Beijing flights, Shanghai flights, Hainan Airlines deals, Asia travel",
};

// ✅ Hainan Airlines Flight Deals (Top Routes)
const hainanFlightDeals = [
  {
    origin: "New York (JFK)",
    destination: "Beijing (PEK)",
    price: "$899",
    details: "Nonstop • Dreamliner comfort • Full-service meals",
  },
  {
    origin: "Boston (BOS)",
    destination: "Shanghai (PVG)",
    price: "$945",
    details: "1 stop via PEK • Smooth transfer • Great for business travel",
  },
  {
    origin: "Chicago (ORD)",
    destination: "Xi'an (XIY)",
    price: "$965",
    details: "1 stop via Beijing • Cultural gateway • 2x23kg baggage",
  },
  {
    origin: "Los Angeles (LAX)",
    destination: "Chengdu (CTU)",
    price: "$985",
    details: "China’s tech hub • Layover in PEK • Excellent economy seats",
  },
  {
    origin: "Seattle (SEA)",
    destination: "Shenzhen (SZX)",
    price: "$919",
    details: "South China hub • Free inflight Wi-Fi • Modern jets",
  },
  {
    origin: "San Jose (SJC)",
    destination: "Beijing (PEK)",
    price: "$879",
    details: "Bay Area to Asia • Direct flight • Smooth check-in",
  },
  {
    origin: "New York (JFK)",
    destination: "Bangkok (BKK)",
    price: "$989",
    details: "1 stop via PEK • Top Asia route • Onboard entertainment",
  },
  {
    origin: "Chicago (ORD)",
    destination: "Hong Kong (HKG)",
    price: "$1035",
    details: "Via Beijing • Premium economy available",
  },
  {
    origin: "Los Angeles (LAX)",
    destination: "Haikou (HAK)",
    price: "$999",
    details: "Hainan’s home hub • Smooth connections • Inflight Chinese meals",
  },
  {
    origin: "Boston (BOS)",
    destination: "Tokyo (NRT)",
    price: "$1075",
    details: "1 stop via Shanghai • Asia gateway • 5-star rated carrier",
  },
];

const HainanAirlinesPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Hainan Airlines Booking Desk"
        primaryBgClass="bg-[#D71920]"
        textColorClass="text-white"
        buttonColorClass="bg-white"
        buttonTextColorClass="text-[#D71920]"
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Experience Premium Travel to China & Beyond"
        subheading="Fly Hainan Airlines from the U.S. to Beijing, Shanghai, and top Asian cities. Modern fleet and award-winning service included."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Hainan Airlines Deals"
        ctaPhone="+1-866-750-4501"
      />

      {/* Trust Badges */}
      <AirlineTrustBadges airlineName={airlineName} brandColor={brandColor} />

      {/* Destination Grid */}
      <AirlineDestinations airlineName={airlineName} brandColor={brandColor} />

      {/* Flight Deals Section */}
      <AirlinesFlightDeals
        airlineName={airlineName}
        brandColor={brandColor}
        flightDeals={hainanFlightDeals}
      />

      {/* Why Fly Hainan Airlines */}
      <WhyFlyHainanAirlinesUSA />

      {/* FAQs */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="Hainan Airlines"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Jason L.",
            location: "Boston, MA 🇺🇸",
            review:
              "Great flight to Shanghai. Everything was smooth, from check-in to landing. Will fly Hainan again!",
          },
          {
            name: "Emily W.",
            location: "Los Angeles, CA 🇺🇸",
            review:
              "The Beijing flight was excellent. Spacious seating and great food options made the journey relaxing.",
          },
          {
            name: "Yuki H.",
            location: "Seattle, WA 🇺🇸",
            review:
              "I flew to Shenzhen for business and loved the service. Hainan Airlines exceeded expectations.",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal Promo CTA */}
      <AirlinesMobilePromoModal
        airlineName="Hainan Airlines"
        bgColor="bg-[#D71920]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default HainanAirlinesPage;
