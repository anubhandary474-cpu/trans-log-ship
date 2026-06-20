import Image from "next/image";
export default function Home() {
  const services = [
    "Freight Forwarding",
    "Customs Clearance",
    "Warehousing",
    "Project Cargo",
    "Cross Border Logistics",
    "Reefer Cargo",
  ];
  
  const clientTypes = [
    "Trusted by Importers",
    "Trusted by Exporters",
    "Manufacturers",
    "Industrial Clients",
    "Supply Chain Teams",
  ];
  
  const industries = [
    { name: "Manufacturing", icon: "🏭" },
    { name: "Automotive", icon: "🚛" },
    { name: "Engineering", icon: "⚙️" },
    { name: "Chemicals", icon: "🧪" },
    { name: "FMCG", icon: "📦" },
    { name: "Retail", icon: "🛒" },
    { name: "Pharmaceuticals", icon: "💊" },
    { name: "Industrial Projects", icon: "🏗️" },
  ];
  
  const networkCountries = [
    "India",
    "Nepal",
    "Bhutan",
    "Bangladesh",
  ];
  
  const processSteps = [
    "Inquiry",
    "Planning",
    "Freight Movement",
    "Customs Clearance",
    "Delivery",
  ];

  return (
    <main
  className="relative text-white bg-fixed bg-cover bg-center"
  style={{
    backgroundImage: "url('/images/hero-ship.jpg')",
  }}
>
  <div className="absolute inset-0 bg-[#020B2D]/80 pointer-events-none" />
  <div className="relative z-10">

      {/* NAVBAR */}

      <nav className="fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-5">
        <div className="backdrop-blur-2xl bg-[#08183f]/80 border border-cyan-500/20 rounded-3xl px-8 py-5 flex items-center justify-between shadow-[0_0_50px_rgba(0,194,255,0.08)]">
          <div className="flex items-center gap-3">

          <Image
  src="/logo/logo.png"
  alt="Trans-log Ship"
  width={70}
  height={70}
  className="object-contain"
  priority
/>

<div>

  <h2 className="font-bold text-xl tracking-wider">
    TRANS-LOG SHIP PVT. LTD.
  </h2>

  <p className="text-xs text-cyan-300">
    Global Logistics Partner
  </p>

</div>

</div>

            <div className="hidden md:flex gap-8 text-gray-300">
              <a href="#" className="hover:text-cyan-400 transition">
                Home
              </a>

              <a href="#" className="hover:text-cyan-400 transition">
                Services
              </a>

              <a href="#" className="hover:text-cyan-400 transition">
                Projects
              </a>

              <a href="#" className="hover:text-cyan-400 transition">
                About
              </a>

              <a href="#" className="hover:text-cyan-400 transition">
                Contact
              </a>
            </div>

            <button className="bg-cyan-500 hover:bg-cyan-400 transition px-5 py-3 rounded-xl font-semibold">
              Request Quote
            </button>

          </div>
        </div>
      </nav>

      {/* HERO */}

      <section className="relative min-h-screen flex items-center justify-center pt-40">
        {/* Dark Overlay */}
        
        {/* Glow Effect */}

        <div className="absolute w-[900px] h-[900px] bg-cyan-500/20 rounded-full blur-[180px]" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">

          <div className="inline-block px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 uppercase text-sm tracking-widest">
            Global Logistics Technology Partner
          </div>

          <h1 className="mt-8 text-6xl md:text-8xl font-bold">
          Trans-log Ship 
          </h1>

          <h2 className="mt-6 text-2xl md:text-3xl text-cyan-300 font-semibold">
            Global Freight Forwarding, Customs Clearance,
            Warehousing & Project Logistics
          </h2>

          <p className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto">
            Powering international trade across India,
            Nepal, Bhutan and Bangladesh with seamless
            logistics execution.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <button className="bg-cyan-500 hover:bg-cyan-400 px-8 py-4 rounded-xl font-semibold">
              Request Quote
            </button>

            <button className="border border-white/20 hover:bg-white/10 px-8 py-4 rounded-xl transition">
              Explore Services
            </button>

          </div>

          {/* STATS */}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">

            <div>
              <h3 className="text-4xl font-bold text-cyan-400">
                76000+
              </h3>
              <p className="text-gray-300 mt-2">
                Shipments
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-cyan-400">
                22+
              </h3>
              <p className="text-gray-300 mt-2">
                Years Experience
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-cyan-400">
                48+
              </h3>
              <p className="text-gray-300 mt-2">
                Dedicated Trailers
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-cyan-400">
                4
              </h3>
              <p className="text-gray-300 mt-2">
                Countries Covered
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* SERVICES */}

      <section className="py-28 px-6">

        <div className="max-w-7xl mx-auto">

          <h2 className="text-5xl font-bold text-center">
            Our Services
          </h2>

          <p className="text-center text-gray-400 mt-4">
            Comprehensive logistics solutions for modern global trade.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-16">

            {services.map((service) => (
              <div
                key={service}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl hover:border-cyan-400 hover:-translate-y-2 transition duration-300"
              >
                <h3 className="text-2xl font-semibold">
                  {service}
                </h3>

                <p className="text-gray-400 mt-4">
                  Enterprise-grade logistics solutions designed
                  for international trade and supply chain excellence.
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>
      {/* WHY CHOOSE US */}

      <section className="py-28 px-6 bg-[#020B2D]/55 backdrop-blur-[2px]">

<div className="max-w-7xl mx-auto">

  <div className="text-center">

    <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm">
      Why Choose Us
    </p>

    <h2 className="text-5xl md:text-6xl font-bold mt-4">
      Logistics Expertise Built Over Two Decades
    </h2>

    <p className="max-w-3xl mx-auto text-gray-400 mt-6 text-lg">
      Delivering reliable freight forwarding, customs clearance,
      warehousing and project logistics solutions across South Asia.
    </p>

  </div>

  <div className="grid md:grid-cols-3 gap-8 mt-20">

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
      <h3 className="text-cyan-400 text-4xl font-bold">
        22+
      </h3>

      <h4 className="text-2xl font-semibold mt-4">
        Years Experience
      </h4>

      <p className="text-gray-400 mt-4">
        Established in 2003 with a proven record in global trade
        and logistics operations.
      </p>
    </div>

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
      <h3 className="text-cyan-400 text-4xl font-bold">
        76000+
      </h3>

      <h4 className="text-2xl font-semibold mt-4">
        Shipments Managed
      </h4>

      <p className="text-gray-400 mt-4">
        Successfully executed thousands of import and export
        movements across industries.
      </p>
    </div>

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
      <h3 className="text-cyan-400 text-4xl font-bold">
        48+
      </h3>

      <h4 className="text-2xl font-semibold mt-4">
        Dedicated Trailers
      </h4>

      <p className="text-gray-400 mt-4">
        Strong transportation capabilities supporting
        Pan-India cargo movement.
      </p>
    </div>

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
      <h3 className="text-cyan-400 text-4xl font-bold">
        4
      </h3>

      <h4 className="text-2xl font-semibold mt-4">
        Countries Network
      </h4>

      <p className="text-gray-400 mt-4">
        Strong presence across India, Nepal, Bhutan
        and Bangladesh.
      </p>
    </div>

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
      <h3 className="text-cyan-400 text-4xl font-bold">
        PAN
      </h3>

      <h4 className="text-2xl font-semibold mt-4">
        Customs Expertise
      </h4>

      <p className="text-gray-400 mt-4">
        Customs clearance operations covering major
        ports, airports and border points.
      </p>
    </div>

    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
      <h3 className="text-cyan-400 text-4xl font-bold">
        ODC
      </h3>

      <h4 className="text-2xl font-semibold mt-4">
        Project Cargo
      </h4>

      <p className="text-gray-400 mt-4">
        Specialized handling of oversized, heavy-lift
        and industrial project cargo.
      </p>
    </div>

  </div>

</div>

</section>
{/* TRUSTED CLIENTS */}

<section className="py-28 px-6 bg-[#020B2D]/55 backdrop-blur-[2px]">
  <div className="max-w-7xl mx-auto">
    <div className="text-center">
      <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm">
        Trusted Network
      </p>

      <h2 className="text-4xl md:text-6xl font-bold mt-4">
        Built For Modern Trade Teams
      </h2>

      <p className="max-w-3xl mx-auto text-gray-400 mt-6 text-lg">
        Supporting importers, exporters, manufacturers and enterprise
        supply chain teams with technology-driven logistics execution.
      </p>
    </div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-16">
      {clientTypes.map((client) => (
        <div
          key={client}
          className="group bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl hover:border-cyan-400/60 hover:bg-cyan-400/10 transition duration-300"
        >
          <div className="w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-300 text-xl font-bold group-hover:scale-110 transition">
            ✓
          </div>

          <h3 className="text-lg font-semibold mt-6">
            {client}
          </h3>

          <p className="text-gray-400 text-sm mt-3">
            Reliable logistics coordination for high-value, time-sensitive
            international cargo movements.
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

{/* INDUSTRIES SERVED */}

<section className="py-28 px-6 bg-gradient-to-b from-[#020B2D] to-[#08183f]">
  <div className="max-w-7xl mx-auto">
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
      <div>
        <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm">
          Industries Served
        </p>

        <h2 className="text-4xl md:text-6xl font-bold mt-4">
          Logistics For Complex Industries
        </h2>
      </div>

      <p className="text-gray-400 max-w-xl text-lg">
        From industrial machinery to consumer supply chains, Translog-Ship
        enables seamless movement across regulated and high-demand sectors.
      </p>
    </div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
      {industries.map((industry) => (
        <div
          key={industry.name}
          className="bg-white/5 border border-white/10 rounded-2xl p-7 backdrop-blur-xl hover:-translate-y-2 hover:border-cyan-400/60 transition duration-300"
        >
          <div className="text-4xl">
            {industry.icon}
          </div>

          <h3 className="text-xl font-semibold mt-6">
            {industry.name}
          </h3>

          <p className="text-gray-400 mt-3 text-sm">
            Tailored freight, clearance and cargo coordination for
            industry-specific operational needs.
          </p>
        </div>
      ))}
    </div>
  </div>
</section>

{/* GLOBAL NETWORK */}

<section className="py-28 px-6 bg-[#020B2D]/55 backdrop-blur-[2px] overflow-hidden">
  <div className="max-w-7xl mx-auto">
    <div className="text-center">
      <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm">
        Global Network
      </p>

      <h2 className="text-4xl md:text-6xl font-bold mt-4">
        Connected Across South Asia
      </h2>

      <p className="max-w-3xl mx-auto text-gray-400 mt-6 text-lg">
        Strategic logistics coverage across India, Nepal, Bhutan and
        Bangladesh for cross-border trade, inland movement and customs-led
        cargo execution.
      </p>
    </div>

    <div className="relative mt-20">
      <div className="absolute inset-0 bg-cyan-500/10 blur-[120px] rounded-full" />

      <div className="relative bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative min-h-[360px] rounded-3xl border border-cyan-400/20 bg-[#08183f]/70 overflow-hidden">
            <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,#00C2FF_1px,transparent_1px)] [background-size:28px_28px]" />

            <div className="absolute left-[18%] top-[48%] w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_30px_rgba(0,194,255,0.9)]" />
            <div className="absolute left-[42%] top-[30%] w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_30px_rgba(0,194,255,0.9)]" />
            <div className="absolute left-[58%] top-[42%] w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_30px_rgba(0,194,255,0.9)]" />
            <div className="absolute left-[74%] top-[58%] w-4 h-4 rounded-full bg-cyan-400 shadow-[0_0_30px_rgba(0,194,255,0.9)]" />

            <div className="absolute left-[20%] top-[50%] w-[23%] h-px bg-cyan-400/70 rotate-[-24deg]" />
            <div className="absolute left-[44%] top-[34%] w-[16%] h-px bg-cyan-400/70 rotate-[24deg]" />
            <div className="absolute left-[60%] top-[46%] w-[18%] h-px bg-cyan-400/70 rotate-[28deg]" />

            <div className="absolute left-[10%] top-[55%] text-sm text-cyan-100">
              India
            </div>
            <div className="absolute left-[36%] top-[20%] text-sm text-cyan-100">
              Nepal
            </div>
            <div className="absolute left-[53%] top-[48%] text-sm text-cyan-100">
              Bhutan
            </div>
            <div className="absolute left-[67%] top-[64%] text-sm text-cyan-100">
              Bangladesh
            </div>

            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs text-gray-400">
              <span>Cross-border routes</span>
              <span>Customs-led movement</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {networkCountries.map((country) => (
              <div
                key={country}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-400/60 transition"
              >
                <p className="text-cyan-400 text-sm uppercase tracking-[0.2em]">
                  Coverage
                </p>

                <h3 className="text-2xl font-semibold mt-3">
                  {country}
                </h3>

                <p className="text-gray-400 mt-3 text-sm">
                  Freight coordination, documentation support and inland
                  logistics connectivity.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

{/* PROCESS TIMELINE */}

<section className="py-28 px-6 bg-gradient-to-b from-[#020B2D] to-[#08183f]">
  <div className="max-w-7xl mx-auto">
    <div className="text-center">
      <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm">
        Process
      </p>

      <h2 className="text-4xl md:text-6xl font-bold mt-4">
        From Inquiry To Delivery
      </h2>

      <p className="max-w-3xl mx-auto text-gray-400 mt-6 text-lg">
        A structured logistics workflow designed for visibility, speed and
        dependable execution across every cargo movement.
      </p>
    </div>

    <div className="relative mt-20">
      <div className="hidden lg:block absolute top-10 left-0 right-0 h-px bg-cyan-400/30" />

      <div className="grid md:grid-cols-5 gap-6">
        {processSteps.map((step, index) => (
          <div
            key={step}
            className="relative bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl hover:border-cyan-400/60 hover:-translate-y-2 transition duration-300"
          >
            <div className="w-14 h-14 rounded-2xl bg-cyan-500 text-[#020B2D] flex items-center justify-center font-bold text-xl shadow-[0_0_35px_rgba(0,194,255,0.35)]">
              {index + 1}
            </div>

            <h3 className="text-xl font-semibold mt-6">
              {step}
            </h3>

            <p className="text-gray-400 text-sm mt-3">
              Coordinated by logistics specialists to keep cargo movement
              clear, compliant and on schedule.
            </p>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>

{/* CALL TO ACTION */}

<section className="py-28 px-6 bg-[#020B2D]/55 backdrop-blur-[2px]">
  <div className="max-w-6xl mx-auto">
    <div className="relative overflow-hidden rounded-3xl border border-cyan-400/20 bg-[#08183f] px-8 py-16 md:px-16 text-center shadow-[0_0_80px_rgba(0,194,255,0.12)]">
      <div className="absolute inset-0 bg-cyan-500/10 blur-[140px]" />

      <div className="relative z-10">
        <p className="uppercase tracking-[0.3em] text-cyan-400 text-sm">
          Move With Confidence
        </p>

        <h2 className="text-4xl md:text-6xl font-bold mt-5">
          Ready To Move Cargo Across Borders?
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto mt-6 text-lg">
          Partner with a technology-driven logistics team built for
          international trade, cross-border movement and enterprise cargo
          execution.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-cyan-500 hover:bg-cyan-400 text-white px-8 py-4 rounded-xl font-semibold transition">
            Request Freight Quote
          </button>

          <button className="border border-white/20 hover:bg-white/10 px-8 py-4 rounded-xl transition">
            Contact Team
          </button>
        </div>
      </div>
    </div>
  </div>
</section>

{/* FOOTER */}

<footer className="px-6 py-16 bg-[#020B2D]/55 backdrop-blur-[2px] border-t border-white/10">
  <div className="max-w-7xl mx-auto">
    <div className="grid md:grid-cols-4 gap-12">
      <div>
        <div className="flex items-center gap-3">
          <Image
            src="/logo/logo.png"
            alt="Translog-Ship Pvt. Ltd."
            width={56}
            height={56}
            className="object-contain"
          />

          <div>
            <h3 className="font-bold text-lg">
              Translog-Ship Pvt. Ltd.
            </h3>

            <p className="text-cyan-300 text-sm">
              Global Logistics Technology Partner
            </p>
          </div>
        </div>

        <p className="text-gray-400 mt-6 text-sm">
          Technology-driven global logistics partner enabling seamless
          international trade across South Asia.
        </p>
      </div>

      <div>
        <h4 className="font-semibold text-lg">
          Company
        </h4>

        <div className="flex flex-col gap-3 mt-5 text-gray-400">
          <a href="#" className="hover:text-cyan-400 transition">Home</a>
          <a href="#" className="hover:text-cyan-400 transition">Services</a>
          <a href="#" className="hover:text-cyan-400 transition">About</a>
          <a href="#" className="hover:text-cyan-400 transition">Contact</a>
        </div>
      </div>

      <div>
        <h4 className="font-semibold text-lg">
          Services
        </h4>

        <div className="flex flex-col gap-3 mt-5 text-gray-400">
          <a href="#" className="hover:text-cyan-400 transition">Freight Forwarding</a>
          <a href="#" className="hover:text-cyan-400 transition">Customs Clearance</a>
          <a href="#" className="hover:text-cyan-400 transition">Warehousing</a>
          <a href="#" className="hover:text-cyan-400 transition">Project Cargo</a>
        </div>
      </div>

      <div>
        <h4 className="font-semibold text-lg">
          Contact
        </h4>

        <div className="flex flex-col gap-3 mt-5 text-gray-400 text-sm">
          <p>Email: pricing@translogship.com</p>
          <p>Phone: +91 84780 40397</p>
          <p>Location: India</p>
          <p>Coverage: India, Nepal, Bhutan, Bangladesh</p>
        </div>
      </div>
    </div>

    <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between gap-4 text-gray-500 text-sm">
      <p>
        © 2026 Translog-Ship Pvt. Ltd. All rights reserved.
      </p>

      <p>
        Global logistics. Customs. Warehousing. Cross-border trade.
      </p>
    </div>
  </div>
  </footer>
      </div>
    </main>
  );
}