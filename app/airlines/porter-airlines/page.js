import WhyFlyPorterUSA from "@/components/Airlines/porter/WhyFlyPorterUSA";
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

// ✅ Porter Brand Theme
const brandColor = "#E31937"; // Porter red
const airlineName = "Porter Airlines";

// ✅ SEO Metadata
export const metadata = {
  title: "Book Porter Airlines | Premium Regional Flights | Travelfetish®",
  description:
    "Fly Porter's premium regional service across Canada and to US destinations from Billy Bishop Airport. Enjoy free beer/wine and comfortable seating.",
  keywords:
    "Porter flights, Toronto City Airport, Montreal flights, Ottawa flights, Chicago flights, Boston flights, premium regional airline",
};

// ✅ Porter Flight Deals (Top Routes)
const porterDeals = [
  {
    origin: "Toronto (YTZ)",
    destination: "Montreal (YUL)",
    price: "$99",
    details: "One-way • All-inclusive • Frequent departures",
  },
  {
    origin: "Ottawa (YOW)",
    destination: "New York (EWR)",
    price: "$129",
    details: "US gateway • Customs pre-clearance",
  },
  {
    origin: "Toronto (YTZ)",
    destination: "Chicago (MDW)",
    price: "$149",
    details: "Midwest connection • Downtown airports",
  },
  {
    origin: "Halifax (YHZ)",
    destination: "Toronto (YTZ)",
    price: "$119",
    details: "East Coast special • Free snacks/drinks",
  },
  {
    origin: "Montreal (YUL)",
    destination: "Boston (BOS)",
    price: "$109",
    details: "New England route • Business traveler favorite",
  },
];

const PorterPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Porter Booking Assistance"
        primaryBgClass="bg-[#E31937]"
        textColorClass="text-white"
        buttonColorClass="bg-[#E31937]"
        buttonTextColorClass="text-white"
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Refined Regional Travel"
        subheading="Porter Airlines redefines short-haul flights with premium service from convenient downtown airports across Canada and the US."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call for Porter Deals"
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
        flightDeals={porterDeals}
      />

      {/* Why Fly Porter */}
      <WhyFlyPorterUSA />

      {/* FAQ */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="Porter Airlines"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Michael T.",
            location: "Toronto, Canada 🇨🇦",
            review:
              "Travelfetish consistently finds me the best Porter fares. Flying from downtown Toronto saves me hours compared to Pearson!",
          },
          {
            name: "Sarah L.",
            location: "Montreal, Canada 🇨🇦",
            review:
              "Porter's free wine and spacious seats make business trips enjoyable. Travelfetish gets me VIP lounge access every time.",
          },
          {
            name: "David K.",
            location: "Chicago, IL 🇺🇸",
            review:
              "The MDW-YTZ route is my best-kept secret. Travelfetish alerted me to a $99 flash sale that no one else had.",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal Promo CTA */}
      <AirlinesMobilePromoModal
        airlineName="Porter Airlines"
        bgColor="bg-[#E31937]"
        textColor="text-white"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default PorterPage;
