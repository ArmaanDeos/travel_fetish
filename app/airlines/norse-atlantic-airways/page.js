import WhyFlyNorseAtlanticUSA from "@/components/Airlines/atlantic/WhyFlyNorseAtlanticUSA";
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

// ✅ Norse Atlantic Airways Brand Theme
const brandColor = "#00205B"; // Deep Norse blue
const airlineName = "Norse Atlantic Airways";

// ✅ SEO Metadata
export const metadata = {
  title:
    "Book Cheap Norse Atlantic Flights | Travelfetish® Transatlantic Deals",
  description:
    "Fly affordably between the USA and Europe with Norse Atlantic Airways. Low-cost long-haul flights to London, Berlin, Paris, Oslo, and more.",
  keywords:
    "Norse Atlantic flights, cheap transatlantic flights, budget Europe flights, Norse Atlantic deals, Oslo to NYC, Berlin to LA, London to Miami",
};

// ✅ Norse Atlantic Flight Deals (Top Routes)
const norseAtlanticDeals = [
  {
    origin: "New York (JFK)",
    destination: "London (LGW)",
    price: "$299",
    details: "One-way • Boeing 787 • Budget-friendly",
  },
  {
    origin: "Los Angeles (LAX)",
    destination: "Berlin (BER)",
    price: "$399",
    details: "Low-cost long-haul • Seasonal service",
  },
  {
    origin: "Miami (MIA)",
    destination: "Oslo (OSL)",
    price: "$349",
    details: "Nordic gateway • Affordable fares",
  },
  {
    origin: "Orlando (MCO)",
    destination: "Paris (CDG)",
    price: "$319",
    details: "Disney to Paris • Summer special",
  },
  {
    origin: "Fort Lauderdale (FLL)",
    destination: "Rome (FCO)",
    price: "$379",
    details: "Sunshine to history • New route",
  },
  {
    origin: "Boston (BOS)",
    destination: "Copenhagen (CPH)",
    price: "$329",
    details: "Scandinavian escape • 2024 launch",
  },
  {
    origin: "San Francisco (SFO)",
    destination: "Barcelona (BCN)",
    price: "$419",
    details: "West Coast to Spain • Coming soon",
  },
  {
    origin: "Austin (AUS)",
    destination: "Dublin (DUB)",
    price: "$359",
    details: "Tech hub connection • Limited-time deal",
  },
  {
    origin: "Chicago (ORD)",
    destination: "Stockholm (ARN)",
    price: "$389",
    details: "Midwest to Scandinavia • Low fares",
  },
  {
    origin: "Washington (IAD)",
    destination: "Brussels (BRU)",
    price: "$349",
    details: "Capital to capital • EU access",
  },
];

const NorseAtlanticPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Norse Atlantic Booking Assistance"
        primaryBgClass="bg-[#00205B]"
        textColorClass="text-white"
        buttonColorClass="bg-[#00205B]"
        buttonTextColorClass="text-white"
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Affordable Transatlantic Flights"
        subheading="Fly Norse Atlantic Airways for low-cost long-haul between the USA and Europe. Premium comfort at budget prices."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-blue-900/40"
        ctaText="Call Now for Norse Deals"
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
        flightDeals={norseAtlanticDeals}
      />

      {/* Why Fly Norse Atlantic */}
      <WhyFlyNorseAtlanticUSA />

      {/* FAQ */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="Norse Atlantic Airways"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Emma R.",
            location: "New York, NY 🇺🇸",
            review:
              "Travelfetish found me a $299 Norse Atlantic flight to London! The 787 Dreamliner was surprisingly comfortable for a budget airline.",
          },
          {
            name: "Liam S.",
            location: "Los Angeles, CA 🇺🇸",
            review:
              "Thanks to Travelfetish, I flew LAX-Berlin for under $400 roundtrip. Norse Atlantic is perfect for budget-conscious travelers.",
          },
          {
            name: "Sophia K.",
            location: "Miami, FL 🇺🇸",
            review:
              "Travelfetish's Norse Atlantic deal to Oslo saved me $500 compared to legacy airlines. Will definitely fly with them again!",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal Promo CTA */}
      <AirlinesMobilePromoModal
        airlineName="Norse Atlantic Airways"
        bgColor="bg-[#00205B]"
        textColor="text-white"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default NorseAtlanticPage;
