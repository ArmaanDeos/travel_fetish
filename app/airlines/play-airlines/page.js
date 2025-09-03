import WhyFlyPlayUSA from "@/components/Airlines/play/WhyFlyPlayUSA";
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

// ✅ Play Brand Theme
const brandColor = "#5D2D86"; // Play purple
const airlineName = "Play Airlines";

// ✅ SEO Metadata
export const metadata = {
  title: "Book PLAY Airlines | Budget Flights to Europe | Travelfetish®",
  description:
    "Ultra-low-cost flights between North America and Europe via Iceland. PLAY connects you to 20+ European cities at unbeatable prices.",
  keywords:
    "PLAY flights, Iceland stopover, budget Europe flights, Boston to Reykjavik, New York to Berlin, Washington to Dublin, cheap transatlantic",
};

// ✅ PLAY Flight Deals (Top Routes)
const playDeals = [
  {
    origin: "Boston (BOS)",
    destination: "Reykjavik (KEF)",
    price: "$149",
    details: "One-way • Basic fare • Iceland gateway",
  },
  {
    origin: "New York (EWR)",
    destination: "London (STN)",
    price: "$199",
    details: "Via Iceland • Ultra-low-cost",
  },
  {
    origin: "Baltimore (BWI)",
    destination: "Paris (CDG)",
    price: "$219",
    details: "With stopover • Book 6+ weeks ahead",
  },
  {
    origin: "Toronto (YYZ)",
    destination: "Berlin (BER)",
    price: "$229",
    details: "European capital • Budget option",
  },
  {
    origin: "Washington (IAD)",
    destination: "Dublin (DUB)",
    price: "$209",
    details: "Irish special • Free stopover option",
  },
];

const PlayPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="PLAY Booking Assistance"
        primaryBgClass="bg-[#5D2D86]"
        textColorClass="text-white"
        buttonColorClass="bg-[#5D2D86]"
        buttonTextColorClass="text-white"
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Europe for Less"
        subheading="PLAY Airlines connects North America to Europe via Iceland with unbeatable fares on modern Airbus A321neo aircraft."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call for PLAY Deals"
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
        flightDeals={playDeals}
      />

      {/* Why Fly PLAY */}
      <WhyFlyPlayUSA />

      {/* FAQ */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="PLAY Airlines"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Emily R.",
            location: "Boston, MA 🇺🇸",
            review:
              "My $149 PLAY flight to Iceland was perfect for a weekend getaway. Travelfetish helped me pack light to avoid baggage fees!",
          },
          {
            name: "Thomas B.",
            location: "New York, NY 🇺🇸",
            review:
              "For $199 to London, who can complain? Travelfetish showed me how to maximize the Iceland stopover at no extra cost.",
          },
          {
            name: "Olivia S.",
            location: "Toronto, Canada 🇨🇦",
            review:
              "PLAY got me to Berlin for less than half of other airlines. Travelfetish found me a hidden city fare no one else had.",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal Promo CTA */}
      <AirlinesMobilePromoModal
        airlineName="PLAY Airlines"
        bgColor="bg-[#5D2D86]"
        textColor="text-white"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default PlayPage;
