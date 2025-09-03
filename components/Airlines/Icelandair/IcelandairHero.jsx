import { Plane, Phone } from "lucide-react";

export default function IcelandairHeroBanner() {
  return (
    <section className="relative bg-[#00205B] text-white min-h-[600px] h-auto md:h-[70vh] overflow-hidden flex items-center mt-[88px]">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#00205B]/20 via-[#00205B]/50 to-[#001540]/40"></div>
        <img
          src="/images/hero-banner.jpg"
          alt="Icelandair plane flying over scenic Iceland"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          {/* Badge */}
          <div className="mb-6 flex items-center bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 shadow-md">
            <Plane className="w-5 h-5 mr-2 text-[#FFD400]" />
            <span className="text-sm tracking-widest font-semibold uppercase text-white">
              Icelandair
            </span>
          </div>

          {/* Headings */}
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4 tracking-tight">
            Fly with <span className="text-[#06196b]">Icelandair</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium text-white/80 mb-6">
            Smart, Affordable Flights from USA to Europe
          </h2>

          {/* Value prop */}
          <p className="text-lg md:text-xl text-white/90 font-light mb-6 max-w-2xl">
            Enjoy reliable flights with a{" "}
            <span className="text-[#FFD400] font-semibold">free stopover</span>{" "}
            in Reykjavík at no extra cost.
          </p>

          {/* Flight Deals */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6 w-full max-w-3xl">
            {[
              { route: "BOS → KEF", price: "$289" },
              { route: "ORD → LHR", price: "$399" },
              { route: "SEA → CDG", price: "$429" },
            ].map((deal, i) => (
              <div
                key={i}
                className="bg-white/5 backdrop-blur-sm p-5 rounded-xl border border-white/15 hover:border-[#FFD400]/70 transition-all shadow-md"
              >
                <p className="text-sm mb-1 text-white/80">{deal.route}</p>
                <p className="text-3xl font-bold text-white">
                  {deal.price}
                  <span className="text-sm font-normal ml-1">*</span>
                </p>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#06196b] hover:bg-[#06196b] text-white font-semibold py-4 px-10 rounded-lg flex items-center justify-center transition-all shadow-md hover:shadow-[#06196b]/40">
              <Phone className="w-5 h-5 mr-2" />
              Call Now to Book
            </button>
            <button className="bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-10 rounded-lg flex items-center justify-center border border-white/20 transition-all">
              Request a Callback
            </button>
          </div>

          {/* Disclaimer */}
          <p className="mt-8 text-xs text-white/60">
            *One-way fares include taxes. Limited seats. Terms & conditions
            apply.
          </p>
        </div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-[#06196b] via-[#FFD400] to-[#00205B]"></div>
    </section>
  );
}
