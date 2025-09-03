import WhyFlyHorizon from "@/components/Airlines/horizon/WhyFlyHorizon";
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

// ✅ Horizon Air Brand Theme
const brandColor = "#005DAA";
const airlineName = "Horizon Air";

// ✅ SEO Metadata
export const metadata = {
  title: "Book Horizon Air Flights | Travelfetish® Regional Deals",
  description:
    "Book Horizon Air flights operated by Alaska Airlines. Enjoy seamless travel across the Pacific Northwest and West Coast with top customer service.",
  keywords:
    "Horizon Air flights, Alaska regional flights, Horizon Air booking, regional West Coast flights, Horizon Alaska Airlines",
};

// ✅ Top Flight Deals
const horizonFlightDeals = [
  {
    origin: "Seattle (SEA)",
    destination: "Spokane (GEG)",
    price: "$89",
    details: "Operated by Alaska Horizon • Free carry-on • Fast boarding",
  },
  {
    origin: "Portland (PDX)",
    destination: "Redmond (RDM)",
    price: "$99",
    details:
      "Reliable regional route • 1-hour nonstop • Alaska Airlines miles eligible",
  },
  {
    origin: "San Jose (SJC)",
    destination: "Eugene (EUG)",
    price: "$109",
    details:
      "Quick 90-minute flight • Horizon-operated • Great for weekend travel",
  },
  {
    origin: "Boise (BOI)",
    destination: "Seattle (SEA)",
    price: "$105",
    details: "Alaska branded flight • Frequent service • No change fees",
  },
  {
    origin: "Los Angeles (LAX)",
    destination: "Medford (MFR)",
    price: "$119",
    details:
      "Alaska regional flight • Flexible options • Seat selection included",
  },
  {
    origin: "Seattle (SEA)",
    destination: "Missoula (MSO)",
    price: "$135",
    details:
      "Operated by Horizon • Quick boarding • 24/7 support by Travelfetish",
  },
];

const HorizonAirlinesPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Horizon Air Booking Desk"
        primaryBgClass="bg-[#005DAA]"
        textColorClass="text-white"
        buttonColorClass="bg-[#005DAA]"
      />

      {/* Hero Banner */}
      <HeroBanner
        heading="Book Horizon Air Flights Across the West Coast"
        subheading="Fly regionally with Horizon Air — Alaska Airlines' trusted partner in the Pacific Northwest and beyond."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Horizon Deals"
        ctaPhone="+1-866-750-4501"
      />

      {/* Trust Badges */}
      <AirlineTrustBadges airlineName={airlineName} brandColor={brandColor} />

      {/* Destinations */}
      <AirlineDestinations airlineName={airlineName} brandColor={brandColor} />

      {/* Flight Deals */}
      <AirlinesFlightDeals
        airlineName={airlineName}
        brandColor={brandColor}
        flightDeals={horizonFlightDeals}
      />

      {/* Why Fly Section */}
      <WhyFlyHorizon />

      {/* FAQs */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName={airlineName}
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Sarah P.",
            location: "Seattle, WA 🇺🇸",
            review:
              "Travelfetish made booking a quick trip to Spokane with Horizon super simple. Excellent support!",
          },
          {
            name: "Jake T.",
            location: "Portland, OR 🇺🇸",
            review:
              "Fast and reliable regional flights with Horizon. Great pricing and easy to change flights.",
          },
          {
            name: "Lena G.",
            location: "Eugene, OR 🇺🇸",
            review:
              "I loved the Horizon experience through Travelfetish — smooth from booking to landing.",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal CTA */}
      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#005DAA]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default HorizonAirlinesPage;
