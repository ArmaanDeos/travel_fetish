import WhyFlyMesa from "@/components/Airlines/mesa/WhyFlyMesa";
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

// ✅ Mesa Airlines Brand Theme
const brandColor = "#004F71";
const airlineName = "Mesa Airlines";

// ✅ SEO Metadata
export const metadata = {
  title: "Book Mesa Airlines Flights | Travelfetish® Regional Deals",
  description:
    "Fly with Mesa Airlines on budget-friendly regional routes across the U.S. Book with Travelfetish and enjoy seamless connections via United Express & American Eagle.",
  keywords:
    "Mesa Airlines flights, Mesa Airlines booking, United Express, American Eagle regional flights, regional US flights, cheap flights Mesa Airlines",
};

// ✅ Flight Deals for Mesa Airlines
const mesaFlightDeals = [
  {
    origin: "Houston (IAH)",
    destination: "McAllen (MFE)",
    price: "$98",
    details:
      "Operated by United Express • Quick regional hop • Carry-on included",
  },
  {
    origin: "Phoenix (PHX)",
    destination: "El Paso (ELP)",
    price: "$109",
    details: "American Eagle route • 1h 30m nonstop • Priority boarding",
  },
  {
    origin: "Dallas (DFW)",
    destination: "Tucson (TUS)",
    price: "$135",
    details: "American partner flight • Changeable fares • No hidden fees",
  },
  {
    origin: "Houston (IAH)",
    destination: "Harlingen (HRL)",
    price: "$105",
    details: "United Express • Fast boarding • Low taxes included",
  },
  {
    origin: "Phoenix (PHX)",
    destination: "Yuma (YUM)",
    price: "$89",
    details: "American Eagle service • Smooth check-in • Great for short trips",
  },
  {
    origin: "Dallas (DFW)",
    destination: "Roswell (ROW)",
    price: "$119",
    details: "Mesa-operated regional • Full support from Travelfetish 24/7",
  },
];

const MesaAirlinesPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Mesa Airlines Booking Desk"
        primaryBgClass="bg-[#004F71]"
        textColorClass="text-white"
        buttonColorClass="bg-[#004F71]"
      />

      {/* Hero Banner */}
      <HeroBanner
        heading="Book Mesa Airlines Flights Across the U.S."
        subheading="Mesa Airlines connects regional America with reliable, affordable service under United Express & American Eagle brands."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Deals"
        ctaPhone="+1-866-750-4501"
      />

      {/* Trust Badges */}
      <AirlineTrustBadges airlineName={airlineName} brandColor={brandColor} />

      {/* Destinations Grid */}
      <AirlineDestinations airlineName={airlineName} brandColor={brandColor} />

      {/* Dynamic Flight Deals */}
      <AirlinesFlightDeals
        airlineName={airlineName}
        brandColor={brandColor}
        flightDeals={mesaFlightDeals}
      />

      {/* Custom Why Fly Mesa Component (optional) */}
      <WhyFlyMesa />

      {/* FAQ Section */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName={airlineName}
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Dylan M.",
            location: "El Paso, TX 🇺🇸",
            review:
              "Travelfetish made booking with Mesa Airlines seamless! Quick flight to Phoenix and excellent support.",
          },
          {
            name: "Ana R.",
            location: "Yuma, AZ 🇺🇸",
            review:
              "Mesa Airlines and Travelfetish are my go-to combo! Affordable and always on time.",
          },
          {
            name: "Gary T.",
            location: "Harlingen, TX 🇺🇸",
            review:
              "Booked a last-minute trip to Houston with Mesa via Travelfetish—smooth and reliable experience!",
          },
        ]}
      />

      {/* Footer */}
      <Footer />

      {/* Mobile CTA Modal */}
      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#004F71]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default MesaAirlinesPage;
