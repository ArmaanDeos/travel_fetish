import WhyFlySkyWest from "@/components/Airlines/skywest/WhySkywestAirlines";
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

// ✅ SkyWest Airlines Brand Theme
const brandColor = "#0B2341";
const airlineName = "SkyWest Airlines";

// ✅ SEO Metadata
export const metadata = {
  title: "Book Regional SkyWest Flights | Travelfetish® Official Partner",
  description:
    "Book affordable SkyWest Airlines flights across the U.S. Connect to major hubs with top regional deals and 24/7 booking support from Travelfetish.",
  keywords:
    "SkyWest flights, regional airline deals, SkyWest booking USA, SkyWest Airlines routes, Delta Connection, United Express, American Eagle, Alaska regional flights",
};

const skywestFlightDeals = [
  {
    origin: "Salt Lake City (SLC)",
    destination: "Bozeman (BZN)",
    price: "$139",
    details:
      "Operated by Delta Connection • Free carry-on • Same-day change available",
  },
  {
    origin: "Denver (DEN)",
    destination: "Aspen (ASE)",
    price: "$159",
    details: "United Express flight • All taxes included • Flexible booking",
  },
  {
    origin: "Chicago (ORD)",
    destination: "Cedar Rapids (CID)",
    price: "$129",
    details:
      "American Eagle operated • Fast check-in • Ideal for business travel",
  },
  {
    origin: "Los Angeles (LAX)",
    destination: "Fresno (FAT)",
    price: "$99",
    details:
      "Operated for United Airlines • Free seat selection • 24/7 support",
  },
  {
    origin: "Dallas-Fort Worth (DFW)",
    destination: "Wichita Falls (SPS)",
    price: "$119",
    details:
      "American Eagle partner • Checked bag available • Reliable schedule",
  },
  {
    origin: "Phoenix (PHX)",
    destination: "Flagstaff (FLG)",
    price: "$109",
    details: "Delta Connection route • Quick 1-hour hop • No booking fee",
  },
  {
    origin: "San Francisco (SFO)",
    destination: "Eureka/Arcata (ACV)",
    price: "$129",
    details:
      "Operated by United Express • Includes personal item • On-time flights",
  },
  {
    origin: "Portland (PDX)",
    destination: "Medford (MFR)",
    price: "$105",
    details:
      "Alaska regional service • Family friendly • Refundable fare options",
  },
  {
    origin: "Seattle (SEA)",
    destination: "Yakima (YKM)",
    price: "$115",
    details: "Alaska Air partner flight • 45-min nonstop • Free carry-on",
  },
  {
    origin: "Minneapolis (MSP)",
    destination: "Sioux Falls (FSD)",
    price: "$119",
    details:
      "Delta Connection operated • Ideal for quick weekend trips • Support 24/7",
  },
];

const SkywestAirlinesPage = () => {
  return (
    <div className="">
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="SkyWest Reservation Help Desk"
        primaryBgClass="bg-[#0B2341]"
        textColorClass="text-white"
        buttonColorClass="bg-[#0B2341]"
      />

      {/* Hero Banner */}
      <HeroBanner
        heading="Book SkyWest Regional Flights Across the U.S."
        subheading="Affordable regional connections to major airline hubs. Fly SkyWest with United, Delta, American & Alaska partnerships."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Expert Assistance"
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
        flightDeals={skywestFlightDeals}
      />

      {/* Why Fly SkyWest */}
      <WhyFlySkyWest />

      {/* FAQ Section */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="SkyWest Airlines"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Jason T.",
            location: "Boise, ID 🇺🇸",
            review:
              "Booking with Travelfetish was seamless. My SkyWest connection through Denver was smooth and on time!",
          },
          {
            name: "Emily R.",
            location: "Missoula, MT 🇺🇸",
            review:
              "Needed a last-minute flight to SLC and Travelfetish delivered with great SkyWest options. Highly recommend.",
          },
          {
            name: "Carlos V.",
            location: "Fresno, CA 🇺🇸",
            review:
              "Very professional booking experience with Travelfetish. SkyWest got me to LAX without a hitch.",
          },
        ]}
      />

      {/* Footer */}
      <Footer />

      {/* Modal Popup for Mobile Users */}
      <AirlinesMobilePromoModal
        airlineName="SkyWest Airlines"
        bgColor="bg-[#0B2341]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default SkywestAirlinesPage;
