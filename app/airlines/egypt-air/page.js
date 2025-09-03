import WhyFlyEgyptAirUSA from "@/components/Airlines/egypt-air/WhyFlyEgyptAir";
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

// ✅ EgyptAir Brand Theme
const brandColor = "#002147"; // EgyptAir navy blue
const airlineName = "EgyptAir";

// ✅ SEO Metadata
export const metadata = {
  title: "Book EgyptAir Flights | Travelfetish® Middle East & Africa Deals",
  description:
    "Fly with Egypt's national carrier to Cairo and beyond. Enjoy direct flights from the US to Africa and the Middle East with award-winning hospitality and modern aircraft.",
  keywords:
    "EgyptAir flights, Book EgyptAir, Cairo flights, Africa flights, Middle East travel, Star Alliance, EgyptAir USA, Nile River travel",
};

// ✅ EgyptAir Flight Deals (Top Routes)
const egyptAirFlightDeals = [
  {
    origin: "New York (JFK)",
    destination: "Cairo (CAI)",
    price: "$799",
    details: "Nonstop flight • Boeing 787 Dreamliner • Free checked baggage",
  },
  {
    origin: "Washington (IAD)",
    destination: "Cairo (CAI)",
    price: "$849",
    details: "Direct service • Star Alliance member • 2x23kg baggage allowance",
  },
  {
    origin: "Cairo (CAI)",
    destination: "Luxor (LXR)",
    price: "$129",
    details: "Daily flights • Nile Valley gateway • 1x23kg bag included",
  },
  {
    origin: "Los Angeles (LAX)",
    destination: "Cairo (CAI)",
    price: "$899",
    details: "1-stop via JFK • Modern fleet • Comfortable economy class",
  },
  {
    origin: "Cairo (CAI)",
    destination: "Dubai (DXB)",
    price: "$299",
    details: "Frequent flights • Business class upgrades available",
  },
  {
    origin: "Chicago (ORD)",
    destination: "Alexandria (HBE)",
    price: "$879",
    details: "1-stop via CAI • Mediterranean gateway • Excellent service",
  },
];

const EgyptAirAirlinesPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="EgyptAir Booking Assistance"
        primaryBgClass="bg-[#002147]"
        textColorClass="text-white"
        buttonColorClass="bg-[#002147]" // EgyptAir red
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Discover Ancient Wonders with Egypt's National Airline"
        subheading="Fly directly from the US to Cairo with convenient connections across Africa and the Middle East. Experience legendary Egyptian hospitality in the skies."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for EgyptAir Deals"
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
        flightDeals={egyptAirFlightDeals}
      />

      {/* Why Fly EgyptAir */}
      <WhyFlyEgyptAirUSA />

      {/* FAQ */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="EgyptAir"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Nadia K.",
            location: "New York, NY 🇺🇸",
            review:
              "The direct flight to Cairo was excellent. EgyptAir's service made me feel welcome from the moment I boarded!",
          },
          {
            name: "Omar S.",
            location: "Washington, DC 🇺🇸",
            review:
              "Perfect for visiting family in Egypt. The Dreamliner aircraft made the long flight comfortable.",
          },
          {
            name: "Sarah M.",
            location: "Chicago, IL 🇺🇸",
            review:
              "Great connection to Luxor through Cairo. The staff were attentive and the food was delicious.",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal Promo CTA */}
      <AirlinesMobilePromoModal
        airlineName="EgyptAir"
        bgColor="bg-[#002147]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default EgyptAirAirlinesPage;
