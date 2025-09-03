import WhyFlyCapeAir from "@/components/Airlines/cape/WhyFlyCape";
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

// ✅ Cape Air Brand Theme
const brandColor = "#1A4380";
const airlineName = "Cape Air";

// ✅ SEO Metadata
export const metadata = {
  title: "Book Cape Air Flights | Travelfetish® Island & Regional Deals",
  description:
    "Fly with Cape Air to top island and regional destinations like Nantucket, Martha’s Vineyard, and the Caribbean. Trusted by travelers for short-haul convenience and scenic air routes.",
  keywords:
    "Cape Air flights, Book Cape Air, Cape Air deals, Nantucket flights, Martha’s Vineyard flights, Cape Air Caribbean, regional airline, New England island flights",
};

// ✅ Cape Air Flight Deals
const capeAirFlightDeals = [
  {
    origin: "Boston (BOS)",
    destination: "Nantucket (ACK)",
    price: "$89",
    details: "Short scenic flight • Free carry-on • Operated by Cape Air",
  },
  {
    origin: "Hyannis (HYA)",
    destination: "Martha’s Vineyard (MVY)",
    price: "$79",
    details: "Perfect for weekend getaways • 30-minute hop",
  },
  {
    origin: "San Juan (SJU)",
    destination: "Vieques (VQS)",
    price: "$109",
    details: "Island connection • Daily flights • Free changes available",
  },
  {
    origin: "Boston (BOS)",
    destination: "Lebanon, NH (LEB)",
    price: "$99",
    details: "Quick regional route • Ideal for business travelers",
  },
  {
    origin: "San Juan (SJU)",
    destination: "Tortola (EIS)",
    price: "$119",
    details: "Cape Air Caribbean route • Fast check-in • Loyalty eligible",
  },
  {
    origin: "St. Thomas (STT)",
    destination: "St. Croix (STX)",
    price: "$95",
    details: "Island hop • 25-minute flight • Great for vacationers",
  },
];

const CapeAirAirlinesPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Cape Air Booking Assistance"
        primaryBgClass="bg-[#1A4380]"
        textColorClass="text-white"
        buttonColorClass="bg-[#1A4380]"
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Book Cape Air Flights Across New England & The Caribbean"
        subheading="Scenic short-haul flights to islands and regional hubs. Trusted by travelers for comfort, safety, and convenience."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Cape Air Deals"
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
        flightDeals={capeAirFlightDeals}
      />

      {/* Why Fly Cape Air */}
      <WhyFlyCapeAir />

      {/* FAQ */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="Cape Air"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Emily C.",
            location: "Boston, MA 🇺🇸",
            review:
              "Cape Air made my Nantucket trip quick and easy. Travelfetish was super helpful throughout!",
          },
          {
            name: "Carlos M.",
            location: "San Juan, PR 🇵🇷",
            review:
              "Great experience flying to Tortola with Cape Air. Seamless booking and amazing island views!",
          },
          {
            name: "Laura B.",
            location: "Hyannis, MA 🇺🇸",
            review:
              "I love using Cape Air for summer island getaways. Travelfetish always finds me the best deals.",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal Promo CTA */}
      <AirlinesMobilePromoModal
        airlineName="Cape Air"
        bgColor="bg-[#1A4380]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default CapeAirAirlinesPage;
