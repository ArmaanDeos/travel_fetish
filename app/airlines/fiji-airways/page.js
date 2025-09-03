import WhyFlyFijiAirwaysUSA from "@/components/Airlines/fiji/WhyFlyFijiAirways";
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

// ✅ Fiji Airways Brand Theme
const brandColor = "#0D5F87";
const airlineName = "Fiji Airways";

// ✅ SEO Metadata
export const metadata = {
  title: "Book Fiji Airways Flights | Travelfetish® South Pacific Island Deals",
  description:
    "Fly with Fiji's national airline to Nadi and beyond. Experience the spirit of the South Pacific with award-winning service to Fiji, Australia, New Zealand, and the Pacific Islands.",
  keywords:
    "Fiji Airways flights, Book Fiji Airways, Nadi flights, South Pacific travel, Fiji vacation, island hopping, Australia flights, New Zealand flights",
};

// ✅ Fiji Airways Flight Deals (Top Routes)
const fijiAirwaysDeals = [
  {
    origin: "Los Angeles (LAX)",
    destination: "Nadi (NAN)",
    price: "$899",
    details: "Nonstop • Boeing 737 MAX • Free checked baggage",
  },
  {
    origin: "San Francisco (SFO)",
    destination: "Nadi (NAN)",
    price: "$879",
    details: "Direct service • Island hospitality • 2x23kg baggage",
  },
  {
    origin: "Nadi (NAN)",
    destination: "Sydney (SYD)",
    price: "$499",
    details: "Daily flights • Perfect Australia-Fiji connection",
  },
  {
    origin: "Honolulu (HNL)",
    destination: "Nadi (NAN)",
    price: "$699",
    details: "Pacific Island gateway • Short 5.5 hour flight",
  },
  {
    origin: "Nadi (NAN)",
    destination: "Auckland (AKL)",
    price: "$349",
    details: "Multiple daily flights • Seamless New Zealand access",
  },
  {
    origin: "Vancouver (YVR)",
    destination: "Nadi (NAN)",
    price: "$999",
    details: "Seasonal direct • Canada-Fiji connection",
  },
  {
    origin: "Nadi (NAN)",
    destination: "Christchurch (CHC)",
    price: "$429",
    details: "South Island access • Comfortable A330 service",
  },
  {
    origin: "Nadi (NAN)",
    destination: "Apia (APW)",
    price: "$299",
    details: "Samoa connection • Island hopping made easy",
  },
  {
    origin: "Nadi (NAN)",
    destination: "Tonga (TBU)",
    price: "$279",
    details: "Friendly Islands • Short 1.5 hour flight",
  },
  {
    origin: "Nadi (NAN)",
    destination: "Vanuatu (VLI)",
    price: "$349",
    details: "Melanesian adventure • Daily connections",
  },
];

const FijiAirwaysPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Fiji Airways Booking Assistance"
        primaryBgClass="bg-[#0D5F87]"
        textColorClass="text-white"
        buttonColorClass="bg-[#0D5F87]"
        buttonTextColorClass="text-white"
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Experience the Spirit of the South Pacific"
        subheading="Fly Fiji Airways to paradise with award-winning service to Nadi and beyond. Your island escape begins here."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-blue-900/40"
        ctaText="Call Now for Fiji Deals"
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
        flightDeals={fijiAirwaysDeals}
      />

      {/* Why Fly Fiji Airways */}
      <WhyFlyFijiAirwaysUSA />

      {/* FAQ */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="Fiji Airways"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Sarah J.",
            location: "Los Angeles, CA 🇺🇸",
            review:
              "The LAX-Nadi flight was the perfect start to our honeymoon. The Fijian hospitality began the moment we boarded!",
          },
          {
            name: "Michael T.",
            location: "Sydney, Australia 🇦🇺",
            review:
              "Fiji Airways makes island getaways so easy. The Sydney-Nadi route is my favorite quick escape.",
          },
          {
            name: "Lisa M.",
            location: "Vancouver, Canada 🇨🇦",
            review:
              "The seasonal direct flight from Vancouver saved us so much time. The crew made us feel like family.",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal Promo CTA */}
      <AirlinesMobilePromoModal
        airlineName="Fiji Airways"
        bgColor="bg-[#0D5F87]"
        textColor="text-white"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default FijiAirwaysPage;
