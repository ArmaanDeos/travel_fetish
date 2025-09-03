import WhyFlyKuwaitAirwaysUSA from "@/components/Airlines/kuwait/WhyFlyKuwaitAirways";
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

// ✅ Kuwait Airways Theme
const brandColor = "#0033A0";
const airlineName = "Kuwait Airways";

// ✅ SEO Metadata
export const metadata = {
  title: "Book Kuwait Airways Flights | Travelfetish® Middle East & Asia Deals",
  description:
    "Fly Kuwait Airways from the U.S. to Kuwait, India, Pakistan, and the Middle East. Enjoy premium service, spacious seating, and seamless connections via Kuwait City.",
  keywords:
    "Kuwait Airways USA, Kuwait Airways flights, Book Kuwait Airways, Kuwait City airport, Middle East flights, India routes, Pakistan flights, premium cabin Kuwait Airways",
};

// ✅ Flight Deals for Kuwait Airways
const kuwaitAirwaysDeals = [
  {
    origin: "New York (JFK)",
    destination: "Kuwait City (KWI)",
    price: "$785",
    details: "Direct • Spacious economy • Free baggage included",
  },
  {
    origin: "New York (JFK)",
    destination: "Delhi (DEL)",
    price: "$865",
    details: "1 stop via KWI • 30kg baggage • Indian meals available",
  },
  {
    origin: "New York (JFK)",
    destination: "Mumbai (BOM)",
    price: "$875",
    details: "Modern A330neo • Layover in Kuwait • No hidden fees",
  },
  {
    origin: "Washington DC (IAD)",
    destination: "Lahore (LHE)",
    price: "$889",
    details: "1 stop via KWI • Convenient timings • Halal meals",
  },
  {
    origin: "New York (JFK)",
    destination: "Cairo (CAI)",
    price: "$795",
    details: "Middle East hub • Arabic-speaking crew • Smooth service",
  },
  {
    origin: "Chicago (ORD)",
    destination: "Dhaka (DAC)",
    price: "$915",
    details: "Great for Bangladeshi travelers • Comfort onboard",
  },
  {
    origin: "New York (JFK)",
    destination: "Islamabad (ISB)",
    price: "$899",
    details: "Premium onboard meals • Long-haul comfort",
  },
  {
    origin: "Washington DC (IAD)",
    destination: "Hyderabad (HYD)",
    price: "$875",
    details: "Transit via KWI • Friendly staff • Inflight entertainment",
  },
  {
    origin: "New York (JFK)",
    destination: "Manila (MNL)",
    price: "$935",
    details: "Asian gateway • Trusted service from the U.S.",
  },
  {
    origin: "New York (JFK)",
    destination: "Dubai (DXB)",
    price: "$785",
    details: "Middle East express • Kuwait stopover • Duty-free deals",
  },
];

const KuwaitAirwaysPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Kuwait Airways Booking Desk"
        primaryBgClass="bg-[#0033A0]"
        textColorClass="text-white"
        buttonColorClass="bg-[#0033A0]"
        buttonTextColorClass="text-[#0033A0]"
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Fly Kuwait Airways — Experience Middle East Excellence"
        subheading="Book flights from the U.S. to Kuwait and beyond. Modern fleet, gourmet meals, and seamless service from JFK & IAD."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Kuwait Airways Deals"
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
        flightDeals={kuwaitAirwaysDeals}
      />

      {/* Why Fly Kuwait Airways */}
      <WhyFlyKuwaitAirwaysUSA />

      {/* FAQ Section */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="Kuwait Airways"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Ahmed S.",
            location: "New York, NY 🇺🇸",
            review:
              "Smooth direct flight to Kuwait City. Excellent crew and food onboard. Highly recommend Kuwait Airways for Gulf travel.",
          },
          {
            name: "Priya N.",
            location: "Washington DC 🇺🇸",
            review:
              "Booked via Travelfetish. Great deal and comfortable flight to Hyderabad with a quick stop in Kuwait.",
          },
          {
            name: "Imran R.",
            location: "Chicago, IL 🇺🇸",
            review:
              "Best value for money to fly to Pakistan. The service, meals, and legroom were all excellent.",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal CTA */}
      <AirlinesMobilePromoModal
        airlineName="Kuwait Airways"
        bgColor="bg-[#0033A0]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default KuwaitAirwaysPage;
