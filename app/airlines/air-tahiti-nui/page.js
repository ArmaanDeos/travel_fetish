import WhyFlyAirTahitiNuiUSA from "@/components/Airlines/tahiti/WhyFlyAirTahitiNuiUSA";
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

// ✅ Air Tahiti Nui Brand Theme
const brandColor = "#003580";
const airlineName = "Air Tahiti Nui";

// ✅ SEO Metadata
export const metadata = {
  title: "Book Air Tahiti Nui Flights | Travelfetish® French Polynesia Deals",
  description:
    "Fly with French Polynesia's flag carrier to Papeete and beyond. Experience the beauty of Tahiti with award-winning service to the South Pacific islands, Los Angeles, Paris, and more.",
  keywords:
    "Air Tahiti Nui flights, Book Air Tahiti Nui, Papeete flights, French Polynesia travel, Tahiti vacation, Bora Bora flights, Moorea flights, South Pacific travel",
};

// ✅ Air Tahiti Nui Flight Deals (Top Routes)
const airTahitiNuiDeals = [
  {
    origin: "Los Angeles (LAX)",
    destination: "Papeete (PPT)",
    price: "$899",
    details: "Nonstop • Boeing 787 • Free checked baggage",
  },
  {
    origin: "San Francisco (SFO)",
    destination: "Papeete (PPT)",
    price: "$929",
    details: "Weekly service • Island hospitality • 2x23kg baggage",
  },
  {
    origin: "Papeete (PPT)",
    destination: "Bora Bora (BOB)",
    price: "$199",
    details: "Daily flights • 50-minute paradise hop",
  },
  {
    origin: "New York (JFK)",
    destination: "Papeete (PPT)",
    price: "$1,199",
    details: "Via LAX • Seamless connection",
  },
  {
    origin: "Papeete (PPT)",
    destination: "Moorea (MOZ)",
    price: "$129",
    details: "15-minute scenic flight",
  },
  {
    origin: "Paris (CDG)",
    destination: "Papeete (PPT)",
    price: "$1,499",
    details: "Long-haul comfort • Direct service",
  },
  {
    origin: "Papeete (PPT)",
    destination: "Raiatea (RFP)",
    price: "$159",
    details: "Gateway to the Leeward Islands",
  },
  {
    origin: "Auckland (AKL)",
    destination: "Papeete (PPT)",
    price: "$599",
    details: "Pacific Island connection",
  },
  {
    origin: "Papeete (PPT)",
    destination: "Huahine (HUH)",
    price: "$169",
    details: "Authentic Polynesian experience",
  },
  {
    origin: "Tokyo (NRT)",
    destination: "Papeete (PPT)",
    price: "$1,099",
    details: "Seasonal service • Asian gateway",
  },
];

const AirTahitiNuiPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Air Tahiti Nui Booking Assistance"
        primaryBgClass="bg-[#003580]"
        textColorClass="text-white"
        buttonColorClass="bg-[#003580]"
        buttonTextColorClass="text-white"
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Discover the Magic of French Polynesia"
        subheading="Fly Air Tahiti Nui to paradise with authentic Polynesian hospitality. Your dream Tahitian vacation begins here."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-blue-900/40"
        ctaText="Call Now for Tahiti Deals"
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
        flightDeals={airTahitiNuiDeals}
      />

      {/* Why Fly Air Tahiti Nui */}
      <WhyFlyAirTahitiNuiUSA />

      {/* FAQ */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="Air Tahiti Nui"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Jennifer K.",
            location: "Los Angeles, CA 🇺🇸",
            review:
              "The LAX-PPT flight was magical! The Polynesian welcome with flower leis set the tone for our entire vacation.",
          },
          {
            name: "David R.",
            location: "New York, NY 🇺🇸",
            review:
              "Even with the connection in LAX, Air Tahiti Nui made our journey to Bora Bora seamless and comfortable.",
          },
          {
            name: "Sophie L.",
            location: "Paris, France 🇫🇷",
            review:
              "The direct flight from Paris to Tahiti is worth every euro. The service and comfort are exceptional for such a long flight.",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal Promo CTA */}
      <AirlinesMobilePromoModal
        airlineName="Air Tahiti Nui"
        bgColor="bg-[#003580]"
        textColor="text-white"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default AirTahitiNuiPage;
