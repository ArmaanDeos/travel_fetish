import UnitedAirlinesContent from "@/components/Content/UnitedContent";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import TopFlightRoutes from "@/components/TopFlightRoutes";

const airlineName = "United Airlines";

export const metadata = {
  title:
    "United Airlines Flights | Book Online & Get Exclusive Deals - Travelfetish",
  description:
    "Book United Airlines flights online and enjoy premium services, seamless bookings, and exclusive deals. Compare fares, reserve tickets, and call our United booking desk today!",
  keywords:
    "United Flights, United Airlines Booking, United Tickets, Book United Flights, United Reservations, United Flight Deals",
};

const unitedRoutes = [
  {
    date: "08 Oct 2025 - 15 Oct 2025",
    fromCode: "JFK",
    fromCity: "New York",
    toCode: "LHR",
    toCity: "London Heathrow",
    price: "$620.00",
    duration: "7h 10m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "UA 921",
  },
  {
    date: "14 Oct 2025 - 21 Oct 2025",
    fromCode: "SFO",
    fromCity: "San Francisco",
    toCode: "CDG",
    toCity: "Paris Charles de Gaulle",
    price: "$710.00",
    duration: "10h 45m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "UA 990",
  },
  {
    date: "20 Oct 2025 - 27 Oct 2025",
    fromCode: "ORD",
    fromCity: "Chicago",
    toCode: "FRA",
    toCity: "Frankfurt",
    price: "$640.00",
    duration: "8h 30m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "UA 944",
  },
  {
    date: "25 Oct 2025 - 01 Nov 2025",
    fromCode: "LAX",
    fromCity: "Los Angeles",
    toCode: "AMS",
    toCity: "Amsterdam",
    price: "$690.00",
    duration: "10h 20m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "UA 940",
  },
  {
    date: "02 Nov 2025 - 09 Nov 2025",
    fromCode: "JFK",
    fromCity: "New York",
    toCode: "BCN",
    toCity: "Barcelona",
    price: "$580.00",
    duration: "7h 50m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "UA 222",
  },
  {
    date: "07 Nov 2025 - 14 Nov 2025",
    fromCode: "IAD",
    fromCity: "Washington D.C.",
    toCode: "ZRH",
    toCity: "Zurich",
    price: "$640.00",
    duration: "8h 35m",
    stops: 0,
    baggage: "1 cabin bag + 1 checked bag",
    flightNumber: "UA 52",
  },
];

const UnitedAirlinesPage = () => {
  return (
    <div>
      <Header />

      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="United Airlines Booking Desk"
        primaryBgClass="bg-[#0D1F4B]"
        textColorClass="text-white"
        buttonColorClass="bg-[#0D1F4B]"
      />

      <HeroBanner
        heading="Book United Airlines Flights & Exclusive Online Deals"
        subheading="Fly with United Airlines and explore top destinations across the USA and Europe. Compare fares, grab exclusive discounts, and call our 24/7 booking desk for instant reservations."
        showForm={true}
        imagePath="/images/airlines/united-airlines.png"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Instant Booking"
        ctaPhone="+1-866-750-4501"
      />

      <TopFlightRoutes
        airlineName="United Airlines"
        airlineLogo="/images/logo/un-logo.png"
        routes={unitedRoutes}
      />

      <UnitedAirlinesContent phoneNumber="+1-866-750-4501" />

      <Footer />

      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#0D1F4B]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default UnitedAirlinesPage;
