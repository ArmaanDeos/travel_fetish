import WhyFlyCondor from "@/components/Airlines/condor/WhyFlyCondor";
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

// ✅ Condor Airlines Brand Theme
const brandColor = "#FFCC00"; // Condor yellow
const airlineName = "Condor Airlines";

// ✅ SEO Metadata
export const metadata = {
  title: "Book Condor Airlines Flights | Travelfetish® Europe Vacation Deals",
  description:
    "Fly with Germany's leisure airline to top European destinations. Enjoy comfortable Airbus A330neo flights from the US to Frankfurt and beyond at competitive prices.",
  keywords:
    "Condor flights, Book Condor Airlines, Germany flights, Europe vacation deals, Frankfurt flights, Condor USA, leisure airline, affordable Europe flights",
};

// ✅ Condor Airlines Flight Deals (Top Routes)
const condorFlightDeals = [
  {
    origin: "New York (JFK)",
    destination: "Frankfurt (FRA)",
    price: "$499",
    details: "Nonstop • Airbus A330neo • Free entertainment",
  },
  {
    origin: "Los Angeles (LAX)",
    destination: "Munich (MUC)",
    price: "$549",
    details: "Seasonal direct • Premium economy available",
  },
  {
    origin: "Seattle (SEA)",
    destination: "Frankfurt (FRA)",
    price: "$529",
    details: "Summer service • 2x23kg baggage allowance",
  },
  {
    origin: "Las Vegas (LAS)",
    destination: "Frankfurt (FRA)",
    price: "$579",
    details: "Nonstop • Party atmosphere onboard",
  },
  {
    origin: "Portland (PDX)",
    destination: "Berlin (BER)",
    price: "$599",
    details: "1-stop via FRA • Explore Germany's capital",
  },
  {
    origin: "Anchorage (ANC)",
    destination: "Frankfurt (FRA)",
    price: "$649",
    details: "Summer seasonal • Unique polar route",
  },
  {
    origin: "Phoenix (PHX)",
    destination: "Frankfurt (FRA)",
    price: "$569",
    details: "Winter sun escape • Comfortable seating",
  },
  {
    origin: "Minneapolis (MSP)",
    destination: "Düsseldorf (DUS)",
    price: "$589",
    details: "1-stop via FRA • Rhine region gateway",
  },
  {
    origin: "San Francisco (SFO)",
    destination: "Frankfurt (FRA)",
    price: "$519",
    details: "Year-round service • Modern fleet",
  },
  {
    origin: "Boston (BOS)",
    destination: "Munich (MUC)",
    price: "$559",
    details: "Seasonal direct • Bavarian hospitality",
  },
];

const CondorAirlinesPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Condor Airlines Booking Assistance"
        primaryBgClass="bg-[#FFCC00]"
        textColorClass="text-black"
        buttonColorClass="bg-black"
        buttonTextColorClass="text-white"
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Fly Condor to Europe's Top Destinations"
        subheading="Experience German hospitality and competitive fares on comfortable Airbus A330neo flights to Frankfurt and beyond."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Condor Deals"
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
        flightDeals={condorFlightDeals}
      />

      {/* Why Fly Condor */}
      <WhyFlyCondor />

      {/* FAQ */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="Condor Airlines"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Michael R.",
            location: "New York, NY 🇺🇸",
            review:
              "The nonstop to Frankfurt was perfect for my European vacation. Great value and comfortable seats!",
          },
          {
            name: "Anna K.",
            location: "Seattle, WA 🇺🇸",
            review:
              "Condor's summer flights to Germany saved me hundreds compared to other airlines. Excellent service too.",
          },
          {
            name: "David L.",
            location: "Las Vegas, NV 🇺🇸",
            review:
              "The party atmosphere on our Vegas-Frankfurt flight was unforgettable. Great way to start our Euro trip!",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal Promo CTA */}
      <AirlinesMobilePromoModal
        airlineName="Condor Airlines"
        bgColor="bg-[#FFCC00]"
        textColor="text-black"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default CondorAirlinesPage;
