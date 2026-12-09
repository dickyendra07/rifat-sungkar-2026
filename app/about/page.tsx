import Image from "next/image";
import Link from "next/link";
import SponsorsSection from "@/components/SponsorsSection";
import { secretRiding } from "@/data/secret-riding";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const achievements = [
  {
    number: "8x",
    label: "Juara Nasional",
    description:
      "Prestasi yang telah diraih sebagai bukti kredibilitas dan usaha yang nyata sepanjang karir.",
  },
  {
    number: "WRC",
    label: "World Rally Championship",
    description:
      "Berpengalaman di World Rally Championship sebagai bagian dari perjalanan motorsport yang lebih luas.",
  },
  {
    number: "2026",
    label: "Gelar Juara yang Dinanti-nantikan!",
    description:
      "Babak baru Rifat Sungkar 2026 yang menyatukan prestasi, keluarga, serta masa depan dunia otomotif.",
  },
  {
    number: "RS",
    label: "Family Legacy",
    description:
      "Cerita keluarga Sungkar yang penuh value dari generasi ke generasi.",
  },
];

const timeline = [
  {
    year: "Legacy",
    title: "Berawal dari Motorsport",
    description:
      "Rifat Sungkar meniti karirnya lewat kecepatan, presisi, disiplin, dan semangat yang tinggi di dunia motorsport.",
  },
  {
    year: "Champion",
    title: "Bukti Nyata Sang Juara",
    description:
      "Dikenal sebagai 8 kali Juara Nasional, Rifat Sungkar terus menjadi tokoh motorsport yang dipercaya dan disegani di Indonesia.",
  },
  {
    year: "Family",
    title: "Peran di Luar Balapan",
    description:
      "Kisah Rifat Sungkar bukan hanya sekedar balapan, melainkan sebagai seorang ayah yang mengajarkan nilai sportivitas, kekeluargaan, kebersamaan, tanggung jawab, mentorship, hingga cita-cita dan semangat yang diwariskan ke keluarga.",
  },
  {
    year: "2026",
    title: "Memperkenalkan Dua Proyek Terbaru",
    description:
      "Memperkenalkan dua proyek terbaru Rifat Sungkar selama tahun 2026 bersama El Mayka dan Sissy Priscillia.",
  },
];

const values = [
  {
    title: "Discipline",
    description:
      "Di dunia motorsport atau balapan, fokus, disiplin, persiapan yang teliti, konsistensi, dan keberanian menjadi kunci untuk tetap berperforma di bawah tekanan.",
  },
  {
    title: "Legacy",
    description:
      "Nilai-nilai sportivitas, kekeluargaan, kebersamaan, tanggung jawab, mentorship, hingga cita-cita dan semangat yang diwariskan pada kultur balapan.",
  },
  {
    title: "Family",
    description:
      "Menuangkan cerita yang lebih intim dan personal di antara Rifat Sungkar bersama El Mayka dan Sissy Priscillia.",
  },
  {
    title: "Passion",
    description:
      "Semangat yang tak putus dan terus dibawa untuk dunia otomotif serta balapan ditambah rasa penasaran yang tinggi akan hal-hal baru.",
  },
];

export const metadata = {
  title: "Tentang Rifat Sungkar | Inside RS",
  description:
    "Kenali perjalanan Rifat Sungkar, warisan motorsport, nilai keluarga, dan campaign Inside RS 2026.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#07090d] text-white">
      <Navbar />

      <section className="rs-reveal relative overflow-hidden bg-[#07090d] pt-[88px]">
        <div className="relative min-h-[700px] rs-kenburns-bg bg-[url('/images/revisi-rs/page-3/rs-about-hero.webp')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black/48" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/84 via-black/48 to-black/25" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#07090d] to-transparent" />

          <div className="relative z-10 mx-auto grid min-h-[700px] max-w-[1440px] gap-12 px-6 py-20 md:px-10 lg:grid-cols-[1fr_0.72fr] lg:items-center lg:px-12">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#f2a0b8]">
                About Rifat Sungkar
              </p>

              <h1 className="font-tungsten mt-5 max-w-4xl text-7xl font-black uppercase leading-[0.86] tracking-normal text-white md:text-8xl lg:text-9xl">
                Juara yang Tak Pernah
                <br />
                Berhenti di Garis Finish
              </h1>

              <p className="mt-7 max-w-2xl text-xl leading-9 tracking-[0.02em] text-white/80">
                Rifat Sungkar membangun nama dan karirnya lewat keberanian, kedisiplinan, dan
                semangat yang tak pernah luntur akan dunia motorsport. Warisan inilah yang
                diturunkan dari generasi ke generasi untuk menyatukan prestasi, keluarga, serta
                masa depan kultur balapan di Indonesia.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#legacy"
                  className="inline-flex items-center justify-center gap-4 rounded-full bg-gradient-to-r from-[#62d9db] to-[#f19ac2] px-8 py-4 text-[11px] font-black uppercase tracking-[0.24em] text-white shadow-lg shadow-pink-500/20 transition hover:scale-[1.02]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                    →
                  </span>
                  Discover The Legacy
                </a>

                <Link
                  href="/events"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-black/20 px-8 py-4 text-[11px] font-black uppercase tracking-[0.24em] text-white/85 backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-black"
                >
                  Find The Next Event
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-black/35 p-7 shadow-2xl shadow-black/35 backdrop-blur-md">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#62d9db]">
                Inside RS
              </p>

              <h2 className="font-tungsten mt-4 text-5xl font-black uppercase leading-none tracking-normal text-white md:text-6xl">
                Legacy,
                <br />
                Family & Motorsport
              </h2>

              <p className="mt-5 text-base leading-7 tracking-[0.02em] text-white/62">
                Rifat Sungkar 2026 menghadirkan cerita tentang prestasi, keluarga, mentorship,
                dan semangat balapan yang terus diwariskan.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="legacy" className="bg-[#07090d] px-6 py-24 md:px-10 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="relative min-h-[560px]">
            <div className="absolute left-0 top-0 h-[285px] w-[48%] overflow-hidden rounded-2xl border border-white/10 bg-[#111820] shadow-2xl shadow-black/25">
              <img
                src="/images/rs-about-back.png"
                alt="Rifat Sungkar rally car detail"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-black/12" />
              <div className="absolute bottom-0 left-8 h-1 w-[70%] bg-gradient-to-r from-[#62d9db] to-[#f19ac2]" />
            </div>

            <div className="absolute bottom-0 right-0 z-10 w-[82%] overflow-hidden rounded-2xl border border-white/10 bg-[#111820] shadow-2xl shadow-black/40">
              <img
                src="/images/revisi-rs/page-4/rs-journey-image.webp"
                alt="Rifat Sungkar and El Mayka"
                className="h-auto w-full object-contain"
              />
              <div className="absolute inset-0 bg-black/8" />
              <div className="absolute bottom-0 left-8 h-1.5 w-[88%] bg-gradient-to-r from-[#62d9db] to-[#f19ac2]" />
            </div>
          </div>

          <div>
            <p className="text-base font-bold tracking-[0.16em] text-[#f2b0a3]">
              The Journey
            </p>

            <h2 className="font-tungsten mt-6 max-w-[680px] text-6xl font-black uppercase leading-[0.95] tracking-normal text-white md:text-7xl">
              Sebuah Perjalanan Kehidupan yang Lebih dari Sekedar Balapan
            </h2>

            <div className="mt-8 max-w-[760px] space-y-6 text-xl leading-9 tracking-[0.02em] text-white/78">
              <p>
                Selama berkarir di dunia balap, Rifat Sungkar menempa warisan lewat keberanian,
                kedisiplinan, dan semangat motorsport yang kini diteruskan turun temurun, dari
                generasi ke generasi. Berprestasi sebagai 8 kali Juara Nasional di balapan rally,
                Rifat Sungkar tetap menjadi inspirasi bagi kalangan pembalap dan penggiat
                otomotif muda di seluruh Indonesia.
              </p>

              <p>
                Tahun ini, cerita melegendanya berlanjut lewat Rifat Sungkar 2026: The Legend
                Continues dan Secret Riding dalam satu campaign yang menyatukan prestasi,
                keluarga, serta masa depan dunia otomotif.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="rs-reveal relative overflow-hidden bg-[#07090d] px-6 py-20 md:px-10 lg:px-12">
        <div className="pointer-events-none absolute right-8 top-24 hidden h-[320px] w-[320px] bg-[url('/images/rs-ornament-badge.png')] bg-contain bg-center bg-no-repeat opacity-[0.08] lg:block" />

        <div className="relative z-10 mx-auto max-w-[1440px]">
          <div className="mb-12 grid gap-8 lg:grid-cols-[0.75fr_0.95fr] lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#f2a0b8]">
                Achievement Highlights
              </p>
              <h2 className="font-tungsten mt-4 text-6xl font-black uppercase leading-none tracking-normal text-white md:text-7xl">
                Kemenangan di Lintasan
              </h2>
            </div>

            <p className="max-w-2xl text-base leading-7 tracking-[0.02em] text-white/62 lg:justify-self-end">
              Prestasi yang telah diraih sebagai bukti kredibilitas dan usaha yang nyata
              sepanjang karir.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">
            {achievements.map((item) => (
              <article
                key={item.label}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111820] shadow-2xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:border-[#f19ac2]/45 hover:shadow-[0_0_42px_rgba(98,217,219,0.12)]"
              >
                <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-r from-[#62d9db]/35 via-white/5 to-[#f19ac2]/35 opacity-0 transition duration-300 group-hover:opacity-100" />

                <div className="relative z-10 m-px min-h-[210px] rounded-2xl bg-[#111820] p-5 md:min-h-[230px] md:p-6 lg:min-h-[250px]">
                  <p className="font-tungsten text-4xl font-black leading-none text-[#f2a0b8] md:text-5xl lg:text-6xl">
                    {item.number}
                  </p>

                  <h3 className="mt-4 font-tungsten text-3xl font-black leading-none tracking-normal text-white md:text-4xl lg:text-[42px]">
                    {item.label}
                  </h3>

                  <p className="mt-4 text-xs leading-6 tracking-[0.02em] text-white/62 md:text-sm md:leading-7">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.035] p-6">
            <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#f2a0b8]">
              RS Family Legacy
            </p>
            <h3 className="font-tungsten mt-3 text-4xl font-black uppercase leading-none tracking-normal text-white md:text-5xl">
              Cerita Keluarga Sungkar yang Penuh Value dari Generasi ke Generasi!
            </h3>
          </div>
        </div>
      </section>

      <section className="rs-reveal bg-[#07090d] px-6 py-20 md:px-10 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-12">
            <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#f2a0b8]">
              Career Journey
            </p>
            <h2 className="font-tungsten mt-4 max-w-3xl text-6xl font-black uppercase leading-[0.9] tracking-normal text-white md:text-7xl">
              Membangun Masa Depan Lewat Semangat Juara
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
            {timeline.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#111820] p-4 shadow-2xl shadow-black/20 transition hover:-translate-y-1 hover:border-[#f19ac2]/40 md:p-7"
              >
                <p className="font-tungsten text-3xl font-black leading-none text-[#f2a0b8] md:text-5xl">
                  {item.year}
                </p>
                <h3 className="mt-5 text-sm font-black leading-5 tracking-[-0.02em] text-white md:mt-7 md:text-xl md:leading-7">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs leading-5 tracking-[0.02em] text-white/62 md:mt-4 md:text-sm md:leading-7">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rs-reveal bg-[#07090d] px-6 py-20 md:px-10 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#f2a0b8]">
              Campaign Values
            </p>
            <h2 className="font-tungsten mt-4 text-6xl font-black uppercase leading-[0.9] tracking-normal text-white md:text-7xl">
              Value dan Prinsip
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-5">
            {values.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-[#f19ac2]/40 hover:bg-white/[0.05] md:p-6"
              >
                <div className="mb-4 h-1 w-12 rounded-full bg-gradient-to-r from-[#62d9db] to-[#f19ac2] md:mb-5 md:w-14" />
                <h3 className="font-tungsten text-3xl font-black leading-none tracking-normal text-white md:text-4xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs leading-5 tracking-[0.02em] text-white/62 md:mt-4 md:text-sm md:leading-7">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="secret-riding" className="rs-reveal scroll-mt-24 bg-[#07090d] px-6 py-20 md:px-10 lg:px-12">
        <div className="mx-auto grid max-w-[1440px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#111820] lg:grid-cols-2">
          <div className="relative min-h-80 lg:min-h-full">
            <Image fill sizes="(max-width: 1023px) 100vw, 50vw" src={secretRiding.image} alt="Rifat Sungkar dan Sissy Priscillia boncengan di jalan saat Secret Riding" className="object-cover object-center" />
          </div>
          <div className="p-8 md:p-12">
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#62d9db]">Secret Riding</p>
            <h2 className="font-tungsten mt-5 text-5xl uppercase leading-none md:text-6xl">{secretRiding.headline}</h2>
            <p className="mt-6 text-lg leading-8 text-white/75">{secretRiding.summary}</p>
            <p className="mt-4 text-sm leading-7 text-[#f2a0b8]">{secretRiding.location} · 2026</p>
            <Link href="/events/secret-riding" className="mt-8 inline-flex rounded-full bg-gradient-to-r from-[#62d9db] to-[#f19ac2] px-7 py-4 text-sm font-bold text-[#07090d] transition hover:brightness-110">{secretRiding.cta} →</Link>
          </div>
        </div>
      </section>

      <SponsorsSection />

      <section className="rs-reveal px-6 pb-24 pt-10 md:px-10 lg:px-12">
        <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#111820]">
          <div className="absolute inset-0 rs-kenburns-bg bg-[url('/images/rs-cta-homepage.png')] bg-cover bg-center opacity-65" />
          <div className="absolute inset-0 bg-black/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/30" />

          <div className="relative z-10 grid gap-10 p-8 md:p-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.32em] text-[#f2a0b8]">
                Saatnya Lanjutkan Cerita
              </p>

              <h2 className="font-tungsten mt-4 max-w-xl text-6xl font-black uppercase leading-[0.9] tracking-normal text-white md:text-7xl">
                Temukan Seluruh Kegiatan
                <br />
                Inside RS Selama 2026!
              </h2>
            </div>

            <div>
              <p className="max-w-xl text-lg leading-8 tracking-[0.02em] text-white/72">
                Petualangan yang menghadirkan balapan lintas generasi antara Rifat Sungkar dan
                El Mayka serta road trip eksklusif penuh tantangan bersama Sissy Priscillia.
              </p>

              <div className="mt-7 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/events"
                  className="inline-flex items-center justify-center gap-4 rounded-full bg-gradient-to-r from-[#62d9db] to-[#f19ac2] px-8 py-4 text-[11px] font-black uppercase tracking-[0.24em] text-white shadow-lg shadow-pink-500/20 transition hover:scale-[1.02]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                    →
                  </span>
                  Explore The Journey Now
                </Link>

                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-black/20 px-8 py-4 text-[11px] font-black uppercase tracking-[0.24em] text-white/85 backdrop-blur-sm transition hover:border-white hover:bg-white hover:text-black"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
