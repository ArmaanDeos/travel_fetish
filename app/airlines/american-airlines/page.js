import AmericanAirlinesContent from "@/components/Content/AmericanContent";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import TopFlightRoutes from "@/components/TopFlightRoutes";

const airlineName = "American Airlines";

export const metadata = {
  title:
    "American Airlines Flights | Book Online & Get Exclusive Deals - Travelfetish",
  description:
    "Book American Airlines flights online and enjoy premium services, seamless bookings, and exclusive deals. Compare fares, reserve tickets, and call our American Airlines booking desk today!",
  keywords:
    "American Airlines Flights, American Airlines Booking, American Airlines Tickets, Book American Flights, American Airlines Reservations, American Airlines Flight Deals",
};

const americanRoutes = [
  {
    date: "06 Oct 2025 - 13 Oct 2025",
    fromCode: "JFK",
    fromCity: "New York",
    toCode: "LAX",
    toCity: "Los Angeles",
    price: "$420.00",
    duration: "6h 05m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "AA 100",
  },
  {
    date: "12 Oct 2025 - 19 Oct 2025",
    fromCode: "DFW",
    fromCity: "Dallas-Fort Worth",
    toCode: "ORD",
    toCity: "Chicago",
    price: "$380.00",
    duration: "2h 35m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "AA 220",
  },
  {
    date: "18 Oct 2025 - 25 Oct 2025",
    fromCode: "MIA",
    fromCity: "Miami",
    toCode: "LHR",
    toCity: "London Heathrow",
    price: "$650.00",
    duration: "8h 45m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "AA 38",
  },
  {
    date: "24 Oct 2025 - 31 Oct 2025",
    fromCode: "LAX",
    fromCity: "Los Angeles",
    toCode: "CDG",
    toCity: "Paris Charles de Gaulle",
    price: "$720.00",
    duration: "10h 50m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "AA 198",
  },
  {
    date: "30 Oct 2025 - 06 Nov 2025",
    fromCode: "JFK",
    fromCity: "New York",
    toCode: "MEX",
    toCity: "Mexico City",
    price: "$390.00",
    duration: "5h 10m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "AA 123",
  },
  {
    date: "05 Nov 2025 - 12 Nov 2025",
    fromCode: "ORD",
    fromCity: "Chicago",
    toCode: "AMS",
    toCity: "Amsterdam",
    price: "$680.00",
    duration: "9h 20m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "AA 88",
  },
];

const AmericanAirlinesPage = () => {
  return (
    <div>
      <Header />

      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="American Airlines Booking Desk"
        primaryBgClass="bg-[#0D1F4B]"
        textColorClass="text-white"
        buttonColorClass="bg-[#0D1F4B]"
      />

      <HeroBanner
        heading="Book American Airlines Flights & Exclusive Online Deals"
        subheading="Fly with comfort and convenience on American Airlines. Compare fares, grab exclusive discounts, and call our 24/7 booking desk for quick reservations."
        showForm={true}
        imagePath="/images/airlines/american-airlines.png"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Instant Booking"
        ctaPhone="+1-866-750-4501"
      />

      <TopFlightRoutes
        airlineName="American Airlines"
        airlineLogo="/images/logo/aa-logo.png"
        routes={americanRoutes}
      />

      <AmericanAirlinesContent phoneNumber="+1-866-750-4501" />

      <Footer />

      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#0D1F4B]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default AmericanAirlinesPage;
