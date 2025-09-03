import JetBlueAirlinesContent from "@/components/Content/JetBlueContent";
import AirlinesMobilePromo from "@/components/DynamicComponents/AirlinesMobilePromo";
import AirlinesMobilePromoModal from "@/components/DynamicComponents/AirlinesMobilePromoModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HeroBanner from "@/components/HeroBanner";
import TopFlightRoutes from "@/components/TopFlightRoutes";

const airlineName = "JetBlue Airways";

export const metadata = {
  title:
    "JetBlue Airlines Flights | Book Online & Get Exclusive Deals - TravelFetish",
  description:
    "Book JetBlue Airlines flights online with TravelFetish. Enjoy seamless bookings, premium onboard services, and exclusive offers. Call our JetBlue booking desk now!",
  keywords:
    "JetBlue Airlines Flights, JetBlue Booking, JetBlue Tickets, Book JetBlue Flights, JetBlue Reservations, JetBlue Flight Deals, TravelFetish",
};

const jetBlueRoutes = [
  {
    date: "05 Oct 2025 - 12 Oct 2025",
    fromCode: "JFK",
    fromCity: "New York",
    toCode: "LAX",
    toCity: "Los Angeles",
    price: "$310.00",
    duration: "6h 10m",
    stops: 0,
    baggage: "1 carry-on bag + 1 checked bag",
    flightNumber: "B6 405",
  },
  {
    date: "10 Oct 2025 - 17 Oct 2025",
    fromCode: "BOS",
    fromCity: "Boston",
    toCode: "MCO",
    toCity: "Orlando",
    price: "$280.00",
    duration: "3h 20m",
    stops: 0,
    baggage: "1 carry-on bag included",
    flightNumber: "B6 177",
  },
  {
    date: "14 Oct 2025 - 21 Oct 2025",
    fromCode: "FLL",
    fromCity: "Fort Lauderdale",
    toCode: "SJU",
    toCity: "San Juan",
    price: "$260.00",
    duration: "2h 50m",
    stops: 0,
    baggage: "1 carry-on bag included",
    flightNumber: "B6 891",
  },
  {
    date: "20 Oct 2025 - 27 Oct 2025",
    fromCode: "JFK",
    fromCity: "New York",
    toCode: "SFO",
    toCity: "San Francisco",
    price: "$335.00",
    duration: "6h 35m",
    stops: 0,
    baggage: "1 carry-on bag + 1 checked bag",
    flightNumber: "B6 323",
  },
  {
    date: "26 Oct 2025 - 02 Nov 2025",
    fromCode: "EWR",
    fromCity: "Newark",
    toCode: "CUN",
    toCity: "Cancún",
    price: "$420.00",
    duration: "4h 30m",
    stops: 0,
    baggage: "1 carry-on bag included",
    flightNumber: "B6 833",
  },
  {
    date: "03 Nov 2025 - 10 Nov 2025",
    fromCode: "LAX",
    fromCity: "Los Angeles",
    toCode: "MBJ",
    toCity: "Montego Bay",
    price: "$450.00",
    duration: "5h 15m",
    stops: 0,
    baggage: "1 carry-on bag included",
    flightNumber: "B6 141",
  },
];

const JetBluePage = () => {
  return (
    <div>
      <Header />

      <AirlinesMobilePromo
        phoneNumber="+1-866-750-4501"
        headingText="JetBlue Airlines Booking Desk - TravelFetish"
        primaryBgClass="bg-[#003876]"
        textColorClass="text-white"
        buttonColorClass="bg-[#003876]"
      />

      <HeroBanner
        heading="Book JetBlue Airlines Flights & Exclusive Online Deals - TravelFetish"
        subheading="Fly across the USA, Caribbean, and beyond with JetBlue Airways. Compare fares, unlock special offers, and call our 24/7 TravelFetish booking desk for instant reservations."
        showForm={true}
        imagePath="/images/airlines/jetblue-airlines.png"
        overlayColor="bg-gray-900/40"
        ctaText="Call Now for Instant Booking"
        ctaPhone="+1-866-750-4501"
      />

      <TopFlightRoutes
        airlineName="JetBlue Airways"
        airlineLogo="/images/logo/jb-logo.png"
        routes={jetBlueRoutes}
      />

      <JetBlueAirlinesContent phoneNumber="+1-866-750-4501" />

      <Footer />

      <AirlinesMobilePromoModal
        airlineName={airlineName}
        bgColor="bg-[#003876]"
        phoneNumber="+1-866-750-4501"
      />
    </div>
  );
};

export default JetBluePage;
