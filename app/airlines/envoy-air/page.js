// import WhyFlyEnvoy from "@/components/Airlines/envoy/WhyFlyEnvoy";
import WhyFlyEnvoy from "@/components/Airlines/envoy/WhyFlyEnvoy";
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

// ✅ Envoy Air Brand Theme
const brandColor = "#1C2A48";
const airlineName = "Envoy Air";

// ✅ SEO Metadata
export const metadata = {
  title: "Book Envoy Air Flights | Travelfetish® Regional Airline Partner",
  description:
    "Fly with Envoy Air, a leading regional carrier for American Airlines. Connect across the U.S. with affordable fares and seamless service. Call now to book.",
  keywords:
    "Envoy Air flights, American Eagle, regional airline deals, Envoy Air booking, Dallas hub, Chicago ORD regional, American Airlines connection",
};

// ✅ Flight Deals for Envoy Air
const envoyFlightDeals = [
  {
    origin: "Dallas-Fort Worth (DFW)",
    destination: "Lubbock (LBB)",
    price: "$109",
    details: "Operated by American Eagle • Free carry-on • Nonstop service",
  },
  {
    origin: "Chicago O’Hare (ORD)",
    destination: "Peoria (PIA)",
    price: "$99",
    details: "Envoy operated • 1-hour direct flight • No change fee",
  },
  {
    origin: "Miami (MIA)",
    destination: "Tallahassee (TLH)",
    price: "$129",
    details: "American Eagle flight • Same-day change available",
  },
  {
    origin: "DFW",
    destination: "Wichita Falls (SPS)",
    price: "$115",
    details: "Quick 1-hour hop • Reliable schedule • Hand luggage included",
  },
  {
    origin: "Chicago (ORD)",
    destination: "Bloomington (BMI)",
    price: "$105",
    details: "Operated by Envoy • Early morning departures available",
  },
  {
    origin: "MIA",
    destination: "Key West (EYW)",
    price: "$139",
    details: "American Eagle service • 24/7 booking support",
  },
  {
    origin: "DFW",
    destination: "Shreveport (SHV)",
    price: "$119",
    details: "Fast connection • Free seat selection • Refundable fares",
  },
  {
    origin: "ORD",
    destination: "Fort Wayne (FWA)",
    price: "$109",
    details: "Envoy flight • Includes personal item • Flexible ticket options",
  },
  {
    origin: "MIA",
    destination: "Gainesville (GNV)",
    price: "$125",
    details: "American Eagle flight • Top on-time record • Short route",
  },
  {
    origin: "DFW",
    destination: "Killeen (GRK)",
    price: "$112",
    details: "1-hour nonstop • Operated by Envoy • Loyalty points eligible",
  },
];

const EnvoyAirlinesPage = () => {
  return (
    <div className="">
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Envoy Air Booking Help Desk"
        primaryBgClass="bg-[#1C2A48]"
        textColorClass="text-white"
        buttonColorClass="bg-[#1C2A48]"
      />

      {/* Hero Banner */}
      <HeroBanner
        heading="Book Envoy Air Flights Across the U.S."
        subheading="Regional air travel powered by American Eagle. Enjoy seamless connections and low fares with Envoy Air."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now to Book a Flight"
        ctaPhone="+1-866-750-4501"
      />

      {/* Trust Badges */}
      <AirlineTrustBadges airlineName={airlineName} brandColor={brandColor} />

      {/* Destination Coverage */}
      <AirlineDestinations airlineName={airlineName} brandColor={brandColor} />

      {/* Flight Deals Section */}
      <AirlinesFlightDeals
        airlineName={airlineName}
        brandColor={brandColor}
        flightDeals={envoyFlightDeals}
      />

      {/* Why Fly Envoy */}
      <WhyFlyEnvoy />

      {/* FAQ Section */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="Envoy Air"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Tina M.",
            location: "Lubbock, TX 🇺🇸",
            review:
              "Travelfetish made it easy to book my flight to DFW with Envoy. Everything was quick and smooth!",
          },
          {
            name: "Brian R.",
            location: "Peoria, IL 🇺🇸",
            review:
              "I fly Envoy often for work. Booking with Travelfetish was super convenient and reliable.",
          },
          {
            name: "Sofia W.",
            location: "Key West, FL 🇺🇸",
            review:
              "Great service from both Envoy Air and Travelfetish. Highly recommend for short-haul travelers.",
          },
        ]}
      />

      {/* Footer */}
      <Footer />

      {/* Mobile Modal CTA */}
      <AirlinesMobilePromoModal
        airlineName="Envoy Air"
        bgColor="bg-[#1C2A48]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default EnvoyAirlinesPage;
