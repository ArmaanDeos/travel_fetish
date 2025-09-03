import AirlineDestinations from "@/components/DynamicComponents/AirlinesDestination";
import AirlineFAQ from "@/components/DynamicComponents/AirlinesFaqs";
import AirlinesFlightDeals from "@/components/DynamicComponents/AirlinesFlightDeals";
import AirlineTestimonials from "@/components/DynamicComponents/AirlinesTestimonials";
import ExpediaBookingComponent from "@/components/Expedia/ExpediaBookingComponent";
import ExpediaFlightDeals from "@/components/Expedia/ExpediaFlightDeals";
import ExpediaModal from "@/components/Expedia/ExpediaModal";
import ExpediaServices from "@/components/Expedia/ExpediaServices";
import PromotionBanner from "@/components/Expedia/PromotionBanner";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";

// ✅ Expedia Brand Theme
const brandColor = "#0D6EFD";
const companyName = "Expedia";

// ✅ SEO Metadata
export const metadata = {
  title: "Expedia Flight Deals | Book Cheap Flights & Vacation Packages",
  description:
    "Save up to 40% on flights worldwide with Expedia. Bundle hotels + flights for bigger savings. Price match guarantee on thousands of routes.",
  keywords:
    "Expedia flights, cheap airfare, flight deals, vacation packages, hotel + flight bundles, last minute travel deals, Expedia rewards",
};

const topFlightDeals = [
  {
    origin: "New York (JFK)",
    destination: "London (LHR)",
    price: "$399",
    details: "Roundtrip • Multiple airlines • Price match guarantee",
  },
  {
    origin: "Los Angeles (LAX)",
    destination: "Honolulu (HNL)",
    price: "$249",
    details: "Nonstop • Limited time • Free cancellation",
  },
  {
    origin: "Chicago (ORD)",
    destination: "Paris (CDG)",
    price: "$459",
    details: "Spring special • 1 checked bag included",
  },
  {
    origin: "Miami (MIA)",
    destination: "Cancun (CUN)",
    price: "$179",
    details: "Weekend getaway • All-inclusive packages available",
  },
  {
    origin: "Dallas (DFW)",
    destination: "Tokyo (HND)",
    price: "$799",
    details: "Premium economy deals • Expedia member discount",
  },
  {
    origin: "San Francisco (SFO)",
    destination: "Las Vegas (LAS)",
    price: "$89",
    details: "Last-minute deals • 24/7 customer support",
  },
];

const ExpediaReservationPage = () => {
  return (
    <div className="">
      <Header />
      <PromotionBanner
        dealText="FLASH SALE: Save 30% on select flights - Use code TRAVEL30"
        brandColor={brandColor}
      />
      <HeroBanner
        heading="Your Dream Vacation Starts Here"
        subheading="Find the best flight deals, hotel packages, and car rentals all in one place"
        showForm={true}
        imagePath="/images/hero-banner.jpg"
        overlayColor="bg-blue-900/40"
      />
      <ExpediaServices />

      {/* Top Flight Deals */}

      <ExpediaFlightDeals />
      {/* 
      <AirlinesFlightDeals
        airlineName={companyName}
        brandColor={brandColor}
        flightDeals={topFlightDeals}
        sectionTitle="Today's Best Flight Deals"
      /> */}

      <ExpediaBookingComponent
        flightRoutes={[
          { from: "New York (JFK)", to: "London (LHR)" },
          { from: "Los Angeles (LAX)", to: "Tokyo (HND)" },
          { from: "Chicago (ORD)", to: "Orlando (MCO)" },
          { from: "Miami (MIA)", to: "Madrid (MAD)" },
          { from: "Seattle (SEA)", to: "Paris (CDG)" },
          { from: "Atlanta (ATL)", to: "Cancun (CUN)" },
        ]}
      />

      {/* FAQ */}
      <AirlineFAQ
        airline={companyName}
        faqs={[
          {
            question: "Does Expedia offer price matching?",
            answer:
              "Yes! If you find a better price within 24 hours, we'll refund the difference.",
          },
          {
            question: "How do Expedia Rewards work?",
            answer:
              "Earn points on every booking that can be redeemed for discounts on future trips.",
          },
          {
            question: "Can I bundle flights with hotels?",
            answer:
              "Absolutely! Our package deals often save you 30% or more compared to booking separately.",
          },
        ]}
      />

      {/* Testimonials */}
      <AirlineTestimonials
        airlineName={companyName}
        brandColor={brandColor}
        phoneNumber="+1-866-750-4501"
        testimonials={[
          {
            name: "Sarah T.",
            location: "Chicago, IL 🇺🇸",
            review:
              "Saved over $400 on our Paris trip by booking flight+hotel together through Expedia!",
          },
          {
            name: "James L.",
            location: "Denver, CO 🇺🇸",
            review:
              "The price alert feature helped me snag a $250 roundtrip to Hawaii. Amazing deal!",
          },
          {
            name: "Maria G.",
            location: "New York, NY 🇺🇸",
            review:
              "Used my Expedia rewards points to get a free night at our London hotel. So worth it!",
          },
        ]}
      />
      <Footer />
      <ExpediaModal
        dealText="Limited Time: Book by 3/31 for Summer Travel Deals"
        brandColor={brandColor}
      />
    </div>
  );
};

export default ExpediaReservationPage;
