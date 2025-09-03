import WhyFlyZipair from "@/components/Airlines/zipair/WhyFlyZIPAIRTokyoUSA";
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

// ✅ ZIPAIR Brand Theme
const brandColor = "#000080"; // Navy blue
const airlineName = "ZIPAIR Tokyo";

// ✅ SEO Metadata
export const metadata = {
  title: "Book ZIPAIR Tokyo | Budget Flights to Japan | Travelfetish®",
  description:
    "Fly affordably between North America and Tokyo with ZIPAIR's modern Boeing 787 Dreamliners. Premium options available at low-cost prices.",
  keywords:
    "ZIPAIR flights, Tokyo flights, Japan budget airline, Narita flights, Los Angeles to Tokyo, San Jose to Tokyo, ZIPAIR business class",
};

// ✅ ZIPAIR Flight Deals (Top Routes)
const zipairDeals = [
  {
    origin: "Los Angeles (LAX)",
    destination: "Tokyo (NRT)",
    price: "$399",
    details: "One-way • Basic fare • Limited availability",
  },
  {
    origin: "San Jose (SJC)",
    destination: "Tokyo (NRT)",
    price: "$429",
    details: "Silicon Valley route • Tech traveler special",
  },
  {
    origin: "Honolulu (HNL)",
    destination: "Tokyo (NRT)",
    price: "$299",
    details: "Island gateway • Seasonal offer",
  },
  {
    origin: "Tokyo (NRT)",
    destination: "Los Angeles (LAX)",
    price: "$419",
    details: "Return trip • Premium seat upgrade available",
  },
  {
    origin: "San Francisco (SFO)",
    destination: "Tokyo (NRT)",
    price: "$459",
    details: "New route • Early bird special",
  },
];

const ZipairPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="ZIPAIR Booking Assistance"
        primaryBgClass="bg-[#000080]"
        textColorClass="text-white"
        buttonColorClass="bg-[#000080]"
        buttonTextColorClass="text-white"
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Smart Luxury to Tokyo"
        subheading="ZIPAIR combines Japanese hospitality with affordable fares on modern Boeing 787 Dreamliners between North America and Tokyo."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call for ZIPAIR Deals"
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
        flightDeals={zipairDeals}
      />

      {/* Why Fly ZIPAIR */}
      <WhyFlyZipair />

      {/* FAQ */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="ZIPAIR Tokyo"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Daniel K.",
            location: "Los Angeles, CA 🇺🇸",
            review:
              "Travelfetish helped me book ZIPAIR's lie-flat business class for less than economy on other airlines. Unbeatable value to Tokyo!",
          },
          {
            name: "Aiko S.",
            location: "San Jose, CA 🇺🇸",
            review:
              "The direct SJC-NRT flight is a game changer. Travelfetish found me a fare $200 cheaper than booking direct with ZIPAIR.",
          },
          {
            name: "Jason M.",
            location: "Honolulu, HI 🇺🇸",
            review:
              "ZIPAIR's $299 special from HNL was incredible. Travelfetish even helped me add extra baggage at a discount.",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal Promo CTA */}
      <AirlinesMobilePromoModal
        airlineName="ZIPAIR Tokyo"
        bgColor="bg-[#000080]"
        textColor="text-white"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default ZipairPage;
