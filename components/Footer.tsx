import {
  formatPartnerTier,
  getCMSMediaUrl,
  getFooterPartners,
  getGlobalSettings,
  getSocialLinks,
} from "@/lib/cms";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default async function Footer() {
  const settings = await getGlobalSettings();
  const footerPartners = await getFooterPartners();

  const description =
    settings?.footer?.description ||
    "Inside RS is the official campaign platform for Rifat Sungkar 2026, bringing together motorsport legacy, family stories, events, lifestyle, and campaign updates.";

  const copyright =
    settings?.footer?.copyright || "© 2026 Inside RS. All rights reserved.";

  const email = settings?.contact?.email || "hello@inside-rs.com";

  const socialLinks = getSocialLinks(settings);

  return (
    <footer className="bg-[#07090d] px-6 pb-10 pt-20 md:px-10 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="relative mb-10 h-24 overflow-hidden rounded-2xl border border-white/5 bg-[#111820]">
          <div className="absolute inset-0 bg-[url('/images/revisi-rs/rs-pattern-divider.svg')] bg-cover bg-center opacity-95" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07090d] via-transparent to-[#07090d]" />
        </div>

        <div className="grid gap-10 border-t border-white/10 pt-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <img src="/images/revisi-rs/rs-logo-new.svg" alt="Inside RS" className="h-auto w-28" />

            <p className="mt-6 max-w-md text-sm leading-7 tracking-[0.02em] text-white/58">
              {description}
            </p>

            <a
              href={`mailto:${email}`}
              className="mt-7 inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.035] px-6 py-3 text-[11px] font-black uppercase tracking-[0.22em] text-white/72 transition hover:border-[#f19ac2]/40 hover:text-white"
            >
              {email}
            </a>
          </div>

          <div>
            <h3 className="font-tungsten text-4xl font-black leading-none tracking-normal text-white">
              Navigation
            </h3>

            <div className="mt-6 grid gap-3">
              {footerLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-bold text-white/58 transition hover:text-[#f2a0b8]"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-tungsten text-4xl font-black leading-none tracking-normal text-white">
              Continue The Journey
            </h3>

            <div className="mt-6 grid gap-3">
              {socialLinks.length > 0 ? (
                socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-bold text-white/58 transition hover:text-[#62d9db]"
                  >
                    {item.label}
                  </a>
                ))
              ) : (
                <p className="text-sm leading-7 text-white/45">
                  Social media links will be available soon.
                </p>
              )}
            </div>
          </div>
        </div>

        {footerPartners.length > 0 ? (
          <div className="mt-12 border-t border-white/10 pt-10">
            <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.28em] text-[#f2a0b8]">
                  Supported By
                </p>
                <h3 className="font-tungsten mt-3 text-4xl font-black leading-none tracking-normal text-white">
                  Partners
                </h3>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {footerPartners.map((partner) => {
                const logo = getCMSMediaUrl(partner.logo) || "/images/revisi-rs/rs-logo-new.svg";

                return (
                  <a
                    key={partner.id || partner.name}
                    href={partner.websiteUrl || "#"}
                    target={partner.websiteUrl?.startsWith("http") ? "_blank" : undefined}
                    rel={partner.websiteUrl?.startsWith("http") ? "noreferrer" : undefined}
                    className="group rounded-2xl border border-white/10 bg-white/[0.035] p-4 transition hover:border-[#f19ac2]/35 hover:bg-white/[0.055]"
                  >
                    <div className="flex h-16 items-center justify-center rounded-xl bg-black/20 p-3">
                      <img
                        src={logo}
                        alt={partner.name || "Partner"}
                        className="max-h-10 max-w-[140px] object-contain brightness-0 invert"
                      />
                    </div>

                    <p className="mt-4 text-xs font-black uppercase tracking-[0.18em] text-[#62d9db]">
                      {formatPartnerTier(partner.tier)}
                    </p>
                    <p className="mt-2 text-sm font-bold text-white/70 group-hover:text-white">
                      {partner.name}
                    </p>
                  </a>
                );
              })}
            </div>
          </div>
        ) : null}

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-7 text-xs font-bold uppercase tracking-[0.18em] text-white/36 md:flex-row md:items-center md:justify-between">
          <p>{copyright}</p>
          <div className="flex flex-col gap-2 md:items-end">
            <p>Designed for The Legend Continues</p>
            <p>
              Crafted by{" "}
              <a
                href="https://karadigital.id"
                target="_blank"
                rel="noopener"
                title="Kara Digital"
                className="text-white/60 transition hover:text-[#62d9db]"
              >
                Kara Digital
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
