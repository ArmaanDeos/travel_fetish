import WhyFlyArajetUSA from "@/components/Airlines/arajet/WhyFlyArajetUSA";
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

// ✅ Arajet Brand Theme
const brandColor = "#FF6D00"; // Vibrant orange
const airlineName = "Arajet";

// ✅ SEO Metadata
export const metadata = {
  title: "Book Arajet | Caribbean & Latin America Flights | Travelfetish®",
  description:
    "Arajet connects North America to the Dominican Republic and beyond. Ultra-low fares with modern Boeing 737 MAX aircraft across the Americas.",
  keywords:
    "Arajet flights, Santo Domingo flights, Caribbean low-cost airline, SDQ airport, Miami to Dominican Republic, Toronto to Colombia, Central America flights",
};

// ✅ Arajet Flight Deals (Top Routes)
const arajetDeals = [
  {
    origin: "Miami (MIA)",
    destination: "Santo Domingo (SDQ)",
    price: "$99",
    details: "One-way • Basic fare • Frequent flights",
  },
  {
    origin: "Toronto (YYZ)",
    destination: "Santo Domingo (SDQ)",
    price: "$129",
    details: "Canadian gateway • Winter escape",
  },
  {
    origin: "New York (JFK)",
    destination: "Medellín (MDE)",
    price: "$149",
    details: "Via SDQ • Colombian connection",
  },
  {
    origin: "Montreal (YUL)",
    destination: "Santo Domingo (SDQ)",
    price: "$119",
    details: "Quebec special • Year-round service",
  },
  {
    origin: "Santo Domingo (SDQ)",
    destination: "San José (SJO)",
    price: "$79",
    details: "Central America • Costa Rica gateway",
  },
];

const ArajetPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Arajet Booking Assistance"
        primaryBgClass="bg-[#FF6D00]"
        textColorClass="text-white"
        buttonColorClass="bg-[#FF6D00]"
        buttonTextColorClass="text-white"
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Caribbean Low-Cost Leader"
        subheading="Arajet revolutionizes travel to the Dominican Republic and across Latin America with ultra-affordable fares on brand-new Boeing 737 MAX aircraft."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call for Arajet Deals"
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
        flightDeals={arajetDeals}
      />

      {/* Why Fly Arajet */}
      <WhyFlyArajetUSA />

      {/* FAQ */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="Arajet"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Carlos M.",
            location: "Miami, FL 🇺🇸",
            review:
              "Arajet's $99 flights to Santo Domingo are unbelievable. Travelfetish helped me bundle my flights with a hotel for less than airfare alone elsewhere!",
          },
          {
            name: "Isabella G.",
            location: "Toronto, Canada 🇨🇦",
            review:
              "For winter escapes, nothing beats Arajet's prices. Travelfetish finds me deals that include checked bags at no extra cost.",
          },
          {
            name: "Miguel R.",
            location: "New York, NY 🇺🇸",
            review:
              "The connection to Medellín via SDQ is seamless. Travelfetish showed me how to extend my layover in the DR at no extra airfare cost.",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal Promo CTA */}
      <AirlinesMobilePromoModal
        airlineName="Arajet"
        bgColor="bg-[#FF6D00]"
        textColor="text-white"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default ArajetPage;
