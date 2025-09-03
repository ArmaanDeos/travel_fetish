import WhyFlyJSXAirlinesUSA from "@/components/Airlines/jsx/WhyFlyJsxAirlines";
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

// ✅ JSX Airlines Brand Theme
const brandColor = "#005BAC";
const airlineName = "JSX Airlines";

// ✅ SEO Metadata
export const metadata = {
  title:
    "Book JSX Airlines Flights | Travelfetish® US-Mexico Caribbean Flights",
  description:
    "Fly JSX Airlines with luxury regional service across the U.S., Mexico, and the Caribbean. Avoid long lines, enjoy spacious cabins, and book easily with Travelfetish.",
  keywords:
    "JSX Airlines flights, JSX Air booking, semi-private flights, US Mexico JSX, JSX cheap flights, JSX routes, JSX Caribbean flights, JSX Texas hubs, Travelfetish JSX deals",
};

// ✅ JSX Airlines Flight Deals (Top Routes)
const jsxFlightDeals = [
  {
    origin: "Dallas (DAL)",
    destination: "Austin (AUS)",
    price: "$119",
    details: "Nonstop • Semi-private jet • Fast boarding",
  },
  {
    origin: "Las Vegas (LAS)",
    destination: "Los Angeles (LAX)",
    price: "$129",
    details: "1-hour flight • Lounge access • Free checked bag",
  },
  {
    origin: "Phoenix (PHX)",
    destination: "San Diego (SAN)",
    price: "$145",
    details: "Premium seating • 36” legroom • Complimentary drinks",
  },
  {
    origin: "Dallas (DAL)",
    destination: "Houston (HOU)",
    price: "$135",
    details: "Skip TSA • Direct boarding • Business travelers’ choice",
  },
  {
    origin: "Los Angeles (LAX)",
    destination: "Cabo San Lucas (SJD)",
    price: "$259",
    details: "Seasonal flights • 30-min boarding • Passport required",
  },
  {
    origin: "Miami (MIA)",
    destination: "Nassau (NAS)",
    price: "$279",
    details: "New Caribbean route • 2h flight • Elite support",
  },
  {
    origin: "Las Vegas (LAS)",
    destination: "Monterey (MRY)",
    price: "$159",
    details: "Direct • Complimentary snacks • Lounge-style seating",
  },
  {
    origin: "San Diego (SAN)",
    destination: "Burbank (BUR)",
    price: "$139",
    details: "Jet service • Low noise • Pet-friendly flights",
  },
  {
    origin: "Los Angeles (LAX)",
    destination: "Puerto Vallarta (PVR)",
    price: "$279",
    details: "Direct to Mexico • Comfortable cabins • Limited seats",
  },
  {
    origin: "Dallas (DAL)",
    destination: "Denver (APA Centennial)",
    price: "$189",
    details: "Private terminal access • No bag fees • On-time service",
  },
];

const JSXAirlinesPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="JSX Airlines Booking Assistance"
        primaryBgClass="bg-[#005BAC]"
        textColorClass="text-white"
        buttonColorClass="bg-[#005BAC]"
        buttonTextColorClass="text-[#005BAC]"
      />

      {/* Hero Banner */}
      <HeroBanner
        heading="Fly JSX Airlines — Semi-Private Jet Travel"
        subheading="Skip crowded terminals and enjoy short-haul luxury. JSX connects major U.S. cities with Mexico and the Caribbean."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for JSX Airlines Deals"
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
        flightDeals={jsxFlightDeals}
      />

      {/* Why Fly JSX Airlines */}
      <WhyFlyJSXAirlinesUSA />

      {/* FAQ */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="JSX Airlines"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Alex M.",
            location: "Los Angeles, CA 🇺🇸",
            review:
              "JSX is the best-kept secret in travel. No TSA lines, just walk in and fly!",
          },
          {
            name: "Sophia R.",
            location: "Dallas, TX 🇺🇸",
            review:
              "Flew JSX to Austin and back — quickest airport experience I’ve ever had. Travelfetish made booking effortless!",
          },
          {
            name: "Jeremy S.",
            location: "San Diego, CA 🇺🇸",
            review:
              "Highly recommend JSX for short trips. Clean, quiet, and comfortable. Booking through Travelfetish saved me money too.",
          },
        ]}
      />

      <Footer />

      {/* Mobile Promo Modal */}
      <AirlinesMobilePromoModal
        airlineName="JSX Airlines"
        bgColor="bg-[#005BAC]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default JSXAirlinesPage;
