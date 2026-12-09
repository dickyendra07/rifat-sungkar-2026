"use client";

import Image from "next/image";
import { useRef, useState } from "react";

// Original photographs from the client's Rifat & Sissy folder.
const photos = [
  { src: "/images/secret-riding-rifat-sissy.webp", alt: "Rifat dan Sissy boncengan, Sissy menyapa kamera di jalan", position: "50% 58%" },
  { src: "/images/secret-riding/moment-60.webp", alt: "Rifat dan Sissy melintas dengan motor kuning, dilihat dari samping", position: "50% 60%" },
  { src: "/images/secret-riding/moment-95.webp", alt: "Perjalanan rombongan Secret Riding melewati jalan yang dikelilingi pepohonan", position: "50% 78%" },
  { src: "/images/secret-riding/moment-5.webp", alt: "Motor dan perlengkapan rombongan Secret Riding sebelum berangkat", position: "50% 50%" },
  { src: "/images/secret-riding/on-the-road.webp", alt: "Rifat dan Sissy menikmati perjalanan berdua di atas motor", position: "50% 55%" },
  { src: "/images/secret-riding/moment-80.webp", alt: "Rifat dan Sissy berkendara bersama di jalan berpepohonan", position: "50% 65%" },
  { src: "/images/secret-riding/moment-20.webp", alt: "Momen persiapan dengan helm Secret Riding sebelum perjalanan", position: "50% 55%" },
  { src: "/images/secret-riding/moment-50.webp", alt: "Rifat dan Sissy boncengan melewati jalan dengan pepohonan rindang", position: "50% 55%" },
];

export default function SecretRidingGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const move = (direction: number) => setSelected((current) => (current + direction + photos.length) % photos.length);

  return (
    <section id="riding-gallery" aria-labelledby="riding-gallery-title" className="scroll-mt-28 bg-[#07090d] px-6 py-10 md:px-10 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#62d9db]">Secret Riding · Photo Diary</p>
            <h2 id="riding-gallery-title" className="font-tungsten mt-4 text-5xl uppercase leading-none text-white md:text-7xl">Cerita di Sepanjang Jalan</h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-white/60">Potongan momen Rifat dan Sissy, menikmati perjalanan bersama. Klik foto untuk melihat lebih dekat.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {photos.map((photo, index) => (
            <button key={photo.src} type="button" aria-label={`Perbesar foto ${index + 1}: ${photo.alt}`} onClick={() => { setSelected(index); dialog.current?.showModal(); }} className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-[#111820] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#62d9db]">
              <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 767px) 45vw, 25vw" style={{ objectPosition: photo.position }} className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <span aria-hidden="true" className="absolute bottom-4 left-4 text-[10px] font-bold tracking-[0.24em] text-white/80">0{index + 1} / SECRET RIDING</span>
              <span aria-hidden="true" className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-black/25 text-white backdrop-blur-sm">↗</span>
            </button>
          ))}
        </div>
      </div>
      <dialog ref={dialog} aria-label="Galeri foto Secret Riding" onKeyDown={(event) => { if (event.key === "ArrowRight") move(1); if (event.key === "ArrowLeft") move(-1); }} className="fixed inset-0 m-auto w-[94vw] max-w-6xl rounded-2xl border border-white/20 bg-[#0b1016] p-3 text-white shadow-2xl backdrop:bg-black/90 md:p-5">
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#62d9db]">Secret Riding · {selected + 1} / {photos.length}</p>
          <button type="button" onClick={() => dialog.current?.close()} className="rounded-full border border-white/25 px-4 py-2 text-sm">Tutup ✕</button>
        </div>
        <div className="relative h-[65vh] md:h-[72vh]">
          <Image src={photos[selected].src} alt={photos[selected].alt} fill sizes="90vw" className="object-contain" />
        </div>
        <div className="mt-3 flex items-center justify-between gap-4">
          <button type="button" aria-label="Foto sebelumnya" onClick={() => move(-1)} className="rounded-full border border-white/25 px-4 py-2">←</button>
          <p className="text-center text-xs leading-5 text-white/65">{photos[selected].alt}</p>
          <button type="button" aria-label="Foto berikutnya" onClick={() => move(1)} className="rounded-full border border-white/25 px-4 py-2">→</button>
        </div>
      </dialog>
    </section>
  );
}
