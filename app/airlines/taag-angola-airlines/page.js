import WhyFlyTAAGAngolaUSA from "@/components/Airlines/angola/WhyFlyTAAGAngolaUSA";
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

// ✅ TAAG Angola Airlines Brand Theme
const brandColor = "#FF0000";
const airlineName = "TAAG Angola Airlines";

// ✅ SEO Metadata
export const metadata = {
  title:
    "Book TAAG Angola Airlines Flights | Travelfetish® Africa Travel Deals",
  description:
    "Fly with Angola's flag carrier to Luanda and across Africa. Experience convenient connections between the Americas, Europe, and multiple African destinations.",
  keywords:
    "TAAG Angola flights, Book TAAG Angola, Luanda flights, Africa travel, Angola vacation, Southern Africa flights, Lisbon to Luanda, Brazil to Africa",
};

// ✅ TAAG Angola Airlines Flight Deals (Top Routes)
const taagAngolaDeals = [
  {
    origin: "Lisbon (LIS)",
    destination: "Luanda (LAD)",
    price: "$699",
    details: "Daily nonstop • Boeing 777 • 23kg baggage allowance",
  },
  {
    origin: "Rio de Janeiro (GIG)",
    destination: "Luanda (LAD)",
    price: "$799",
    details: "3x weekly • Historic Brazil-Angola connection",
  },
  {
    origin: "Luanda (LAD)",
    destination: "Johannesburg (JNB)",
    price: "$349",
    details: "Daily flights • Southern Africa gateway",
  },
  {
    origin: "Houston (IAH)",
    destination: "Luanda (LAD)",
    price: "$1,099",
    details: "Via Europe • Convenient US-Africa connection",
  },
  {
    origin: "Luanda (LAD)",
    destination: "Windhoek (WDH)",
    price: "$299",
    details: "Short 2-hour flight • Namibia access",
  },
  {
    origin: "São Paulo (GRU)",
    destination: "Luanda (LAD)",
    price: "$849",
    details: "Portuguese-speaking world connection",
  },
  {
    origin: "Luanda (LAD)",
    destination: "Cape Town (CPT)",
    price: "$399",
    details: "Scenic route • 4x weekly",
  },
  {
    origin: "London (LHR)",
    destination: "Luanda (LAD)",
    price: "$799",
    details: "European gateway to Angola",
  },
  {
    origin: "Luanda (LAD)",
    destination: "Maputo (MPM)",
    price: "$429",
    details: "Mozambique connection • Weekly flights",
  },
  {
    origin: "Paris (CDG)",
    destination: "Luanda (LAD)",
    price: "$849",
    details: "Convenient European access",
  },
];

const TAAGAngolaAirlinesPage = () => {
  return (
    <div>
      <Header />

      {/* Mobile Promo Banner */}
      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="TAAG Angola Booking Assistance"
        primaryBgClass="bg-[#FF0000]"
        textColorClass="text-white"
        buttonColorClass="bg-[#FF0000]"
        buttonTextColorClass="text-white"
      />

      {/* Hero Section */}
      <HeroBanner
        heading="Gateway to Angola and Southern Africa"
        subheading="Fly TAAG Angola Airlines for convenient connections between the Americas, Europe, and Africa's most vibrant destinations."
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-red-900/40"
        ctaText="Call Now for Africa Deals"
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
        flightDeals={taagAngolaDeals}
      />

      {/* Why Fly TAAG Angola Airlines */}
      <WhyFlyTAAGAngolaUSA />

      {/* FAQ */}
      <AirlineFAQ airline={airlineName} />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName="TAAG Angola Airlines"
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Miguel S.",
            location: "Lisbon, Portugal 🇵🇹",
            review:
              "The Lisbon-Luanda route is my regular commute. TAAG provides reliable service with good Angolan hospitality.",
          },
          {
            name: "Isabela M.",
            location: "Rio de Janeiro, Brazil 🇧🇷",
            review:
              "Flying TAAG from Rio to Luanda feels like a cultural bridge between our Portuguese-speaking nations.",
          },
          {
            name: "Thomas W.",
            location: "Houston, TX 🇺🇸",
            review:
              "TAAG offers the most convenient routing from Texas to Angola for my oil industry work.",
          },
        ]}
      />

      <Footer />

      {/* Mobile Modal Promo CTA */}
      <AirlinesMobilePromoModal
        airlineName="TAAG Angola Airlines"
        bgColor="bg-[#FF0000]"
        textColor="text-white"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default TAAGAngolaAirlinesPage;
