import WhyFlyRepublic from "@/components/Airlines/republic/WhyFlyRepublic";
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

// ✅ Republic Airways Brand Theme
const brandColor = "#002E5D";
const airlineName = "Republic Airways";

// ✅ SEO Metadata
export const metadata = {
  title: "Book Republic Airways Flights | Travelfetish® Regional Deals",
  description:
    "Fly with Republic Airways across the U.S. with low regional fares and major airline partnerships. Book now with 24/7 expert assistance.",
  keywords:
    "Republic Airways flights, regional airline booking, Republic airline routes, Republic flights USA, American Eagle, Delta Connection, United Express",
};

// ✅ Flight Deals for Republic Airways
const republicFlightDeals = [
  {
    origin: "Charlotte (CLT)",
    destination: "Greenville (GSP)",
    price: "$109",
    details: "Operated by American Eagle • 1-hour nonstop • Free carry-on",
  },
  {
    origin: "Indianapolis (IND)",
    destination: "Chicago O’Hare (ORD)",
    price: "$119",
    details: "United Express route • Short-haul • Same-day changes available",
  },
  {
    origin: "Philadelphia (PHL)",
    destination: "Richmond (RIC)",
    price: "$129",
    details: "American Eagle flight • Flexible fares • No booking fee",
  },
  {
    origin: "Washington DC (DCA)",
    destination: "Buffalo (BUF)",
    price: "$145",
    details: "Delta Connection • 90-minute nonstop • Includes personal item",
  },
  {
    origin: "Newark (EWR)",
    destination: "Columbus (CMH)",
    price: "$135",
    details: "United Express flight • Operated by Republic • Reliable service",
  },
  {
    origin: "LaGuardia (LGA)",
    destination: "Albany (ALB)",
    price: "$99",
    details: "Delta Connection • Early morning departures • On-time record",
  },
  {
    origin: "Indianapolis (IND)",
    destination: "Milwaukee (MKE)",
    price: "$115",
    details: "American Eagle operated • 1h 10m flight • Full support 24/7",
  },
  {
    origin: "Charlotte (CLT)",
    destination: "Savannah (SAV)",
    price: "$139",
    details:
      "American Airlines partner • Refundable options • Seat selection included",
  },
  {
    origin: "Philadelphia (PHL)",
    destination: "Bangor (BGR)",
    price: "$149",
    details:
      "American Eagle service • Smooth check-in • Weekend fares available",
  },
  {
    origin: "Washington DC (DCA)",
    destination: "Norfolk (ORF)",
    price: "$105",
    details: "Delta regional route • Quick access • Loyalty points eligible",
  },
];

const RepublicAirlinesPage = () => {
  return (
    <div className="">
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Republic Airways Booking Desk"
        primaryBgClass="bg-[#002E5D]"
        textColorClass="text-white"
        buttonColorClass="bg-[#002E5D]"
      />

      {/* Hero Banner */}
      <HeroBanner
        heading="Book Republic Airways Flights Across the U.S."
        subheading="Connect to regional cities with affordable fares. Powered by American Eagle, Delta Connection, and United Express."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now to Book Your Flight"
        ctaPhone="+1-866-750-4501"
      />

      {/* Trust Badges */}
      <AirlineTrustBadges airlineName={airlineName} brandColor={brandColor} />

      {/* Destination Coverage */}
      <AirlineDestinations airlineName={airlineName} brandColor={brandColor} />

      {/* Flight Deals Section */}
      <AirlinesFlightDeals
        airlineName={airlineName}
        brandColor={brandColor}
        flightDeals={republicFlightDeals}
      />

      {/* Why Fly Republic Airways */}
      <WhyFlyRepublic />

      {/* FAQ Section */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="Republic Airways"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Rachel D.",
            location: "Columbus, OH 🇺🇸",
            review:
              "Booking through Travelfetish was fast and easy. Republic Airways got me to Newark on time and comfortably.",
          },
          {
            name: "Kevin L.",
            location: "Savannah, GA 🇺🇸",
            review:
              "Excellent regional service. Travelfetish support was helpful and Republic’s flight was smooth.",
          },
          {
            name: "Maya J.",
            location: "Buffalo, NY 🇺🇸",
            review:
              "Great experience with Travelfetish and Republic Airways. I was impressed by their punctuality.",
          },
        ]}
      />

      {/* Footer */}
      <Footer />

      {/* Mobile Modal CTA */}
      <AirlinesMobilePromoModal
        airlineName="Republic Airways"
        bgColor="bg-[#002E5D]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default RepublicAirlinesPage;
