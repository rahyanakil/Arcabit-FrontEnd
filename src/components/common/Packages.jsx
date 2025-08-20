import { useState } from "react";
import {
  Shield,
  Mail,
  ShieldCheck,
  Globe,
  Flame,
  LockKeyhole,
  ShieldAlert,
  Usb,
  HardDrive,
  Cloud,
  ListChecks,
  Zap,
} from "lucide-react";

export default function Packages() {
  return (
    <div className="min-h-screen w-full bg-[#FFFF] ">
      <div className=" w-full bg-[#FFFF] " />
      <ArcabitFeaturesSection />
    </div>
  );
}

export function ArcabitFeaturesSection() {
  const features = [
    { title: "Ochrona plików", icon: Shield, detail: "Monitoruje zmiany i blokuje podejrzane operacje na plikach, by zapobiec szyfrowaniu i utracie danych." },
    { title: "Ochrona poczty", icon: Mail, detail: "Filtruje złośliwe załączniki i linki w klientach pocztowych oraz usługach webmail." },
    { title: "Filtr antyspamowy", icon: ShieldAlert, detail: "Redukuje niechciane wiadomości i ostrzega przed kampaniami phishingowymi." },
    { title: "Ochrona przeglądarki", icon: Globe, detail: "Blokuje niebezpieczne witryny, skrypty i trackery. Chroni bankowość i zakupy online." },
    { title: "Zapora sieciowa", icon: Flame, detail: "Kontroluje ruch przychodzący i wychodzący. Chroni przed skanowaniem portów i włamaniami." },
    { title: "Kontrola dostępu / rodzicielska", icon: LockKeyhole, detail: "Zarządzanie uprawnieniami, harmonogramami i ograniczeniami dla użytkowników i dzieci." },
    { title: "Bezpieczna przeglądarka Safe Browser", icon: ShieldCheck, detail: "Dedykowane środowisko do bankowości i płatności online z dodatkowymi zabezpieczeniami." },
    { title: "Kontrola urządzeń USB", icon: Usb, detail: "Zarządzanie dostępem do nośników wymiennych. Blokady i tryby tylko‑do‑odczytu." },
    { title: "Szyfrowane dyski – Bezpieczny magazyn", icon: HardDrive, detail: "Tworzy zaszyfrowane kontenery na wrażliwe pliki, chroniąc je przed nieautoryzowanym dostępem." },
    { title: "Ochrona w chmurze", icon: Cloud, detail: "Korzysta z reputacji i analiz w chmurze, przyspieszając reakcję na nowe zagrożenia." },
    { title: "Ochrona rejestru", icon: ListChecks, detail: "Nadzoruje krytyczne klucze systemowe, zapobiegając trwałym modyfikacjom malware." },
    { title: "RoundKick EDR", icon: Zap, detail: "Zaawansowana analiza zachowań i reakcja na incydenty dla stanowisk." },
  ];

  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h2 className="mb-8 text-center text-[28px] font-medium leading-tight text-[#1a1a1a] sm:text-[32px]">
          The main protective functions of the package
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 justify-center items-center">
          {features.map((f, idx) => (
            <FeatureFlipCard key={idx} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureFlipCard({ title, icon: Icon, detail }) {
  const [flipped, setFlipped] = useState(false);

  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setFlipped((s) => !s);
    }
  };

  return (
    <div className="group relative h-[90vh]  w-full rounded-[0px]  bg-[# [perspective:1200px] ">
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        onKeyDown={onKeyDown}
        onClick={() => setFlipped((s) => !s)}
        className="relative h-full w-full rounded-[0px] transition-transform duration-500 transform-gpu [transform-style:preserve-3d] ring-1 ring-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff1a2d] "
        style={{ transform: flipped ? "rotateY(-180deg)" : undefined }}
      >
        {/* FRONT */}
        <div className="absolute inset-0 rounded-[0px] bg-[#f9f9f9] px-6 pt-16 [backface-visibility:hidden] ">
          <div className="flex h-full flex-col items-start  gap-4 text-left justify-center  ">
            <Icon className="h-10 w-10 text-[#ff1a2d]" aria-hidden="true" />
            <h3 className="text-[16px] font-semibold text-[#1a1a1a] mt-2">{title}</h3>
          </div>
        </div>

        {/* BACK */}
        <div className="absolute inset-0 rounded-[0px] bg-[#ff1a2d] px-6 pt-16 text-[14px] text-white ring-1 ring-black/5 [backface-visibility:hidden] [transform:rotateY(-180deg)] ">
          <div className="flex h-full justify-center items-center text-left">
            <p className="leading-relaxed">{detail}</p>
          </div>
        </div>
      </div>

      <style>{`
        @media (hover: hover) and (pointer: fine) {
          .group:hover > div[role='button'] { transform: rotateY(-180deg); }
        }
      `}</style>
    </div>
  );
}