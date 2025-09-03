import WhyFlyRoyalAirMarocUSA from "@/components/Airlines/royal-maroc/WhyFlyRoyalAirMaroc";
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

// ✅ Royal Air Maroc Brand Theme
const brandColor = "#C8102E";
const airlineName = "Royal Air Maroc";

// ✅ SEO Metadata
export const metadata = {
  title: "Book Royal Air Maroc Flights | Travelfetish® Morocco & Africa Deals",
  description:
    "Fly Royal Air Maroc from the U.S. to Morocco, Africa, and Europe. Enjoy Moroccan hospitality, seamless Casablanca connections, and award-winning service.",
  keywords:
    "Royal Air Maroc flights, Morocco flights, Casablanca hub, Royal Air Maroc USA, African destinations, Europe flights, Book RAM airlines, Travelfetish deals",
};

// ✅ Flight Deals for Royal Air Maroc
const royalAirMarocDeals = [
  {
    origin: "New York (JFK)",
    destination: "Casablanca (CMN)",
    price: "$759",
    details: "Direct • Modern Boeing 787 • Full-service onboard",
  },
  {
    origin: "Washington DC (IAD)",
    destination: "Marrakech (RAK)",
    price: "$849",
    details: "1 stop via CMN • Free baggage • Moroccan hospitality",
  },
  {
    origin: "Miami (MIA)",
    destination: "Tangier (TNG)",
    price: "$879",
    details: "1 stop • Smooth connections • Cultural capital of Morocco",
  },
  {
    origin: "Boston (BOS)",
    destination: "Fez (FEZ)",
    price: "$899",
    details: "Historic medina • Quick transfer in Casablanca",
  },
  {
    origin: "Chicago (ORD)",
    destination: "Lagos (LOS)",
    price: "$1045",
    details: "Africa connection • Full meal service • Great network",
  },
  {
    origin: "New York (JFK)",
    destination: "Lisbon (LIS)",
    price: "$659",
    details: "Europe access • Transit via Casablanca • Seamless process",
  },
  {
    origin: "Washington DC (IAD)",
    destination: "Barcelona (BCN)",
    price: "$689",
    details: "1 stop in CMN • Award-winning inflight service",
  },
  {
    origin: "New York (JFK)",
    destination: "Accra (ACC)",
    price: "$999",
    details: "Casablanca to Ghana • Reliable African link",
  },
  {
    origin: "Miami (MIA)",
    destination: "Cairo (CAI)",
    price: "$945",
    details: "Transit via CMN • North Africa journey made easy",
  },
  {
    origin: "Boston (BOS)",
    destination: "Tunis (TUN)",
    price: "$885",
    details: "Flexible fares • Mediterranean destination",
  },
];

const RoyalAirMarocPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Royal Air Maroc Booking Assistance"
        primaryBgClass="bg-[#006847]"
        textColorClass="text-white"
        buttonColorClass="bg-[#006847]"
        buttonTextColorClass="text-[#006847]"
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Experience Moroccan Elegance in the Skies"
        subheading="Fly Royal Air Maroc from the U.S. to Casablanca and beyond. Africa and Europe are just a flight away."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Royal Air Maroc Deals"
        ctaPhone="+1-866-750-4501"
      />

      {/* Trust Badges */}
      <AirlineTrustBadges airlineName={airlineName} brandColor={brandColor} />

      {/* Destination Grid */}
      <AirlineDestinations airlineName={airlineName} brandColor={brandColor} />

      {/* Flight Deals Section */}
      <AirlinesFlightDeals
        airlineName={airlineName}
        brandColor={brandColor}
        flightDeals={royalAirMarocDeals}
      />

      {/* Why Fly Section */}
      <WhyFlyRoyalAirMarocUSA />

      {/* FAQs */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="Royal Air Maroc"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Sarah B.",
            location: "New York, NY 🇺🇸",
            review:
              "Royal Air Maroc's flight to Casablanca was smooth and comfortable. Travelfetish made booking easy and fast.",
          },
          {
            name: "Youssef K.",
            location: "Washington DC 🇺🇸",
            review:
              "Flying to Morocco with Royal Air Maroc felt like a cultural experience itself. Excellent service and punctual.",
          },
          {
            name: "Jessica L.",
            location: "Chicago, IL 🇺🇸",
            review:
              "The Casablanca hub makes connections to Africa a breeze. Highly recommend for travelers heading to West Africa.",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal CTA */}
      <AirlinesMobilePromoModal
        airlineName="Royal Air Maroc"
        bgColor="bg-[#006847]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default RoyalAirMarocPage;
