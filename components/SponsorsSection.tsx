import Image from "next/image";

// Names follow the client's Sponsors folder. No sponsorship tiers were supplied.
const sponsors = [
  { name: "Telkomsel", logo: "/images/sponsors/telkomsel.webp", light: false },
  { name: "BRI", logo: "/images/sponsors/bri.webp", light: false },
  { name: "Belkote", logo: "/images/sponsors/belkote.webp", light: true },
  { name: "KITAWRAPIN", logo: "/images/sponsors/kitawrapin.webp", light: true },
  { name: "Rawtyperiot Racing", logo: "/images/sponsors/rawtyperiot-racing.webp", light: true },
  { name: "SAR LEGI", logo: "/images/sponsors/sar-legi.webp", light: true },
];

export default function SponsorsSection() {
  return (
    <section id="sponsors" aria-labelledby="sponsors-heading" className="scroll-mt-28 border-y border-white/10 bg-[#0b1016] px-6 py-20 md:px-10 md:py-24 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#62d9db]">Together, We Go Further</p>
            <h2 id="sponsors-heading" className="font-tungsten mt-4 text-6xl uppercase leading-[0.95] text-white md:text-7xl">Our Sponsors</h2>
          </div>
          <p className="max-w-lg text-base leading-7 text-white/60 lg:justify-self-end">Dukungan yang mengiringi perjalanan, semangat, dan cerita Inside RS.</p>
        </div>
        <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-3">
          {sponsors.map((sponsor) => (
            <li key={sponsor.name} className="group rounded-2xl border border-white/10 bg-[#111820] p-2 transition-colors hover:border-[#62d9db]/40 md:p-3">
              <div className={`flex h-28 items-center justify-center rounded-xl px-4 md:h-36 md:px-8 ${sponsor.light ? "bg-[#f5f5f3]" : "bg-[#111820]"}`}>
                <div className="relative h-16 w-full max-w-[290px] md:h-20">
                  <Image src={sponsor.logo} alt={sponsor.name} fill sizes="(max-width: 767px) 40vw, (max-width: 1023px) 42vw, 360px" className="object-contain transition-transform duration-300 group-hover:scale-[1.03]" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
