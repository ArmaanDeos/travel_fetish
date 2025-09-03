import WhyFlyLaCompagnieUSA from "@/components/Airlines/la-compagnie/WhyFlyLaCompagnieUSA";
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

// ✅ La Compagnie Brand Theme
const brandColor = "#1A1A1A"; // Sleek black
const airlineName = "La Compagnie";

// ✅ SEO Metadata
export const metadata = {
  title: "Book La Compagnie Business Class | Travelfetish® Boutique Flights",
  description:
    "Fly all-business-class with La Compagnie between New York and Europe. Enjoy boutique airline service to Paris, Milan, and Nice at competitive prices.",
  keywords:
    "La Compagnie flights, business class deals, NYC to Paris flights, boutique airline, affordable business class, all-premium airline, Milan flights, Nice flights",
};

// ✅ La Compagnie Flight Deals (Top Routes)
const laCompagnieDeals = [
  {
    origin: "New York (EWR)",
    destination: "Paris (ORY)",
    price: "$1,499",
    details: "All-business-class • Lie-flat seats • Priority service",
  },
  {
    origin: "Newark (EWR)",
    destination: "Nice (NCE)",
    price: "$1,699",
    details: "Seasonal French Riviera • Summer special",
  },
  {
    origin: "New York (EWR)",
    destination: "Milan (MXP)",
    price: "$1,599",
    details: "Italian gateway • Fashion route",
  },
  {
    origin: "Paris (ORY)",
    destination: "Newark (EWR)",
    price: "$1,549",
    details: "Return trip • Exclusive lounge access",
  },
  {
    origin: "Miami (MIA)",
    destination: "Paris (ORY)",
    price: "$1,799",
    details: "New route • Limited-time launch deal",
  },
  {
    origin: "Boston (BOS)",
    destination: "Paris (ORY)",
    price: "$1,649",
    details: "Coming 2025 • Early bird special",
  },
  {
    origin: "Los Angeles (LAX)",
    destination: "Paris (ORY)",
    price: "$1,899",
    details: "Future route • Waitlist available",
  },
  {
    origin: "Chicago (ORD)",
    destination: "Milan (MXP)",
    price: "$1,749",
    details: "Proposed route • Sign up for updates",
  },
  {
    origin: "Washington (IAD)",
    destination: "Nice (NCE)",
    price: "$1,799",
    details: "Potential expansion • Express interest",
  },
  {
    origin: "San Francisco (SFO)",
    destination: "Paris (ORY)",
    price: "$1,999",
    details: "Future West Coast service • Join waitlist",
  },
];

const LaCompagniePage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="La Compagnie Booking Assistance"
        primaryBgClass="bg-[#1A1A1A]"
        textColorClass="text-white"
        buttonColorClass="bg-[#1A1A1A]"
        buttonTextColorClass="text-white"
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Boutique Business Class Experience"
        subheading="Fly La Compagnie's all-business-class cabins between the USA and Europe. Premium service without the premium price."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for La Compagnie Deals"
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
        flightDeals={laCompagnieDeals}
      />

      {/* Why Fly La Compagnie */}
      <WhyFlyLaCompagnieUSA />

      {/* FAQ */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="La Compagnie"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Olivier D.",
            location: "New York, NY 🇺🇸",
            review:
              "Travelfetish secured me a La Compagnie deal that was 40% cheaper than Air France business class. The lie-flat seats are incredible!",
          },
          {
            name: "Isabelle T.",
            location: "Paris, France 🇫🇷",
            review:
              "As a frequent flyer, I only book La Compagnie through Travelfetish now. Their concierge service gets me the best upgrade options.",
          },
          {
            name: "Gabriel M.",
            location: "Miami, FL 🇺🇸",
            review:
              "Travelfetish alerted me to La Compagnie's new Miami-Paris route before it was public. The boutique experience is worth every penny.",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal Promo CTA */}
      <AirlinesMobilePromoModal
        airlineName="La Compagnie"
        bgColor="bg-[#1A1A1A]"
        textColor="text-white"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default LaCompagniePage;
