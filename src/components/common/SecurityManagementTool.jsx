import { useState } from "react";
import {
  FileLock,
  HardDrive,
  Search,
  List,
  ShieldAlert,
  Eraser,
  Disc,
} from "lucide-react";

export default function SecurityManagementTool() {
  return (
    <div className="w-full bg-white text-[#111]">
      <ArcabitToolsGrid />
    </div>
  );
}

function ArcabitToolsGrid() {
  const row1 = [
    {
      title: "Safe Storage",
      icon: FileLock,
      detail:
        "Zaszyfrowany magazyn plików do bezpiecznego przechowywania wrażliwych danych.",
    },
    {
      title: "Kopia zapasowa",
      icon: HardDrive,
      detail:
        "Automatyczne kopie zapasowe i szybkie przywracanie danych w razie awarii.",
    },
    {
      title: "Audyt systemu",
      icon: Search,
      detail:
        "Analiza ustawień i komponentów systemu w celu wykrywania luk bezpieczeństwa.",
    },
  ];

  const row2 = [
    {
      title: "Menadżer procesów",
      icon: List,
      detail:
        "Podgląd i kontrola procesów oraz usług, z wyróżnieniem podejrzanych aktywności.",
    },
    {
      title: "Kwarantanna",
      icon: ShieldAlert,
      detail:
        "Izoluje potencjalnie szkodliwe pliki do bezpiecznej analizy lub usunięcia.",
    },
    {
      title: "Czyszczenie systemu",
      icon: Eraser,
      detail:
        "Usuwa zbędne pliki i pozostałości po infekcjach, poprawiając wydajność.",
    },
    {
      title: "Arcabit Rescue Disc",
      icon: Disc,
      detail:
        "Nośnik rozruchowy do usuwania zagrożeń poza uruchomionym systemem.",
    },
  ];

  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1100px] px-6 pb-4 pt-8 sm:px-8">
        <h2 className="mb-8 text-center text-[28px] font-medium leading-tight text-[#1a1a1a]">
          Security Management Tools
        </h2>

        {/* Row 1: 3 cards */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 h-[100vh]">
          {row1.map((item, i) => (
            <ToolFlipCard key={`r1-${i}`} {...item} />
          ))}
        </div>

        <div className="mt-6" />

        {/* Row 2: 4 cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          {row2.map((item, i) => (
            <ToolFlipCard key={`r2-${i}`} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ToolFlipCard({ title, icon: Icon, detail }) {
  const [flipped, setFlipped] = useState(false);

  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setFlipped((s) => !s);
    }
  };

  return (
    <div className="group relative h-[360px] w-full rounded-none bg-[#f6f6f6] [perspective:1200px]">
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        onKeyDown={onKeyDown}
        onClick={() => setFlipped((s) => !s)}
        className="relative h-full w-full rounded-none transition-transform duration-500 transform-gpu [transform-style:preserve-3d] ring-1 ring-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff1a2d]"
        style={{ transform: flipped ? "rotateY(180deg)" : undefined }}
      >
        {/* FRONT */}
        <div className="absolute inset-0 rounded-none bg-[#f6f6f6] px-6 pt-16 [backface-visibility:hidden]">
          <div className="flex h-full flex-col items-start justify-start gap-4 text-left">
            <Icon className="h-10 w-10 text-[#ff1a2d]" aria-hidden="true" />
            <h3 className="mt-2 text-[16px] font-semibold text-[#0f0f0f]">
              {title}
            </h3>
          </div>
        </div>

        {/* BACK */}
        <div className="absolute inset-0 rounded-none bg-[#ff1a2d] px-6 pt-12 text-[14px] text-white ring-1 ring-black/5 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="flex h-full items-start justify-start text-left">
            <p className="leading-relaxed">{detail}</p>
          </div>
        </div>
      </div>

      {/* Hover flip effect (for desktop) */}
      <style>{`
        @media (hover: hover) and (pointer: fine) {
          .group:hover > div[role='button'] {
            transform: rotateY(180deg);
          }
        }
      `}</style>
    </div>
  );
}
