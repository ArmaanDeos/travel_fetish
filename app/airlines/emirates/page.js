import EmiratesContent from "@/components/Content/EmiratesContent";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import TopFlightRoutes from "@/components/TopFlightRoutes";

const airlineName = "Emirates Airlines";

export const metadata = {
  title:
    "Emirates Airlines Flights | Book Online & Get Exclusive Deals - Travelfetish",
  description:
    "Book Emirates Airlines flights online and enjoy luxury services, world-class comfort, and exclusive offers. Compare fares, reserve tickets, and call our experts for the best flight deals today!",
  keywords:
    "Emirates Airlines Flights, Emirates Booking, Emirates Tickets, Book Emirates Flights, Emirates Reservations, Emirates Flight Deals",
};

const emiratesRoutes = [
  // 🛫 USA ROUTES
  {
    date: "05 Oct 2025 - 12 Oct 2025",
    fromCode: "DXB",
    fromCity: "Dubai",
    toCode: "JFK",
    toCity: "New York",
    price: "$780.00",
    duration: "14h 25m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "EK 201",
  },
  {
    date: "08 Oct 2025 - 15 Oct 2025",
    fromCode: "DXB",
    fromCity: "Dubai",
    toCode: "LAX",
    toCity: "Los Angeles",
    price: "$890.00",
    duration: "16h 10m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "EK 215",
  },
  {
    date: "18 Oct 2025 - 25 Oct 2025",
    fromCode: "DXB",
    fromCity: "Dubai",
    toCode: "ORD",
    toCity: "Chicago O'Hare",
    price: "$850.00",
    duration: "15h 30m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "EK 235",
  },
  {
    date: "22 Oct 2025 - 29 Oct 2025",
    fromCode: "DXB",
    fromCity: "Dubai",
    toCode: "DFW",
    toCity: "Dallas Fort Worth",
    price: "$870.00",
    duration: "16h 00m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "EK 221",
  },
  {
    date: "29 Oct 2025 - 05 Nov 2025",
    fromCode: "DXB",
    fromCity: "Dubai",
    toCode: "IAD",
    toCity: "Washington Dulles",
    price: "$820.00",
    duration: "14h 55m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "EK 231",
  },

  // 🛫 EUROPE ROUTES
  {
    date: "14 Oct 2025 - 21 Oct 2025",
    fromCode: "DXB",
    fromCity: "Dubai",
    toCode: "LHR",
    toCity: "London Heathrow",
    price: "$620.00",
    duration: "7h 45m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "EK 7",
  },
  {
    date: "28 Oct 2025 - 04 Nov 2025",
    fromCode: "DXB",
    fromCity: "Dubai",
    toCode: "CDG",
    toCity: "Paris Charles de Gaulle",
    price: "$640.00",
    duration: "7h 20m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "EK 71",
  },
  {
    date: "02 Nov 2025 - 09 Nov 2025",
    fromCode: "DXB",
    fromCity: "Dubai",
    toCode: "FRA",
    toCity: "Frankfurt",
    price: "$600.00",
    duration: "6h 50m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "EK 43",
  },
  {
    date: "10 Nov 2025 - 17 Nov 2025",
    fromCode: "DXB",
    fromCity: "Dubai",
    toCode: "AMS",
    toCity: "Amsterdam",
    price: "$610.00",
    duration: "7h 05m",
    stops: 0,
    baggage: "2 checked bags included",
    flightNumber: "EK 147",
  },
];

const EmiratesAirlinesPage = () => {
  return (
    <div>
      <Header />

      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="Emirates Airlines Booking Desk"
        primaryBgClass="bg-[#D71921]"
        textColorClass="text-white"
        buttonColorClass="bg-[#D71921]"
      />

      <HeroBanner
        heading="Book Emirates Airlines Flights & Exclusive Online Deals"
        subheading="Fly in luxury and comfort with Emirates Airlines. Compare fares, grab discounts, and call our 24/7 Emirates Booking Desk for instant reservations."
        showForm={true}
        imagePath="/images/airlines/emirates-airlines.png"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Instant Booking"
        ctaPhone="+1-866-750-4501"
      />

      <TopFlightRoutes
        airlineName="Emirates Airlines"
        airlineLogo="/images/logo/emi-logo.png"
        routes={emiratesRoutes}
      />

      <EmiratesContent phoneNumber="+1-866-750-4501" />

      <Footer />

      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#D71921]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default EmiratesAirlinesPage;
