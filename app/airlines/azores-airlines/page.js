import WhyFlyAzoresUSA from "@/components/Airlines/azores/WhyFlyAzoresUSA";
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

// ✅ Azores Airlines Brand Theme
const brandColor = "#005C8A"; // Azores blue
const airlineName = "Azores Airlines";

// ✅ SEO Metadata
export const metadata = {
  title: "Book Azores Airlines | Flights to Portugal & Beyond | Travelfetish®",
  description:
    "Fly Azores Airlines to the stunning Azores islands and onward to mainland Portugal. Stopover program available to explore these Atlantic gems.",
  keywords:
    "Azores flights, SATA airline, Ponta Delgada flights, Azores stopover, Boston to Azores, Toronto to Lisbon, Portugal flights",
};

// ✅ Azores Airlines Flight Deals (Top Routes)
const azoresDeals = [
  {
    origin: "Boston (BOS)",
    destination: "Ponta Delgada (PDL)",
    price: "$399",
    details: "Roundtrip • Azores gateway • Seasonal special",
  },
  {
    origin: "Toronto (YYZ)",
    destination: "Lisbon (LIS)",
    price: "$499",
    details: "Via Azores • Free stopover option",
  },
  {
    origin: "Montreal (YUL)",
    destination: "Terceira (TER)",
    price: "$449",
    details: "Azores island hopping • Historic route",
  },
  {
    origin: "New York (JFK)",
    destination: "Ponta Delgada (PDL)",
    price: "$429",
    details: "Summer special • Whale watching package",
  },
  {
    origin: "Providence (PVD)",
    destination: "Lisbon (LIS)",
    price: "$479",
    details: "Small airport convenience • Azores stopover",
  },
];

const AzoresPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Azores Airlines Booking"
        primaryBgClass="bg-[#005C8A]"
        textColorClass="text-white"
        buttonColorClass="bg-[#005C8A]"
        buttonTextColorClass="text-white"
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Discover the Azores"
        subheading="Azores Airlines connects North America to Portugal's stunning Atlantic islands with convenient flights and free stopover programs."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call for Azores Deals"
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
        flightDeals={azoresDeals}
      />

      {/* Why Fly Azores Airlines */}
      <WhyFlyAzoresUSA />

      {/* FAQ */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="Azores Airlines"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Carlos M.",
            location: "Boston, MA 🇺🇸",
            review:
              "Travelfetish helped me book the Azores stopover program - 3 days in paradise before Lisbon at no extra airfare!",
          },
          {
            name: "Isabella P.",
            location: "Toronto, Canada 🇨🇦",
            review:
              "The $499 fare to Lisbon via the Azores was perfect. Travelfetish even arranged my inter-island flights at a discount.",
          },
          {
            name: "Ryan T.",
            location: "Providence, RI 🇺🇸",
            review:
              "Flying Azores Airlines from PVD saved me a trip to Boston. Travelfetish found me a package with hotels included.",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal Promo CTA */}
      <AirlinesMobilePromoModal
        airlineName="Azores Airlines"
        bgColor="bg-[#005C8A]"
        textColor="text-white"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default AzoresPage;
