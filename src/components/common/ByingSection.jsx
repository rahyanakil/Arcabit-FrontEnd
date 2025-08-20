import { useState } from "react";
import { ListChecks, ShieldAlert, Zap, HardDrive, ArrowRight } from "lucide-react";

export default function ByingSection() {
  return (
    <div className=" min-h-screen w-full bg-white text-[#111]">
      <ArcabitFeaturesSection />
      <ArcabitCTASection />
      
    </div>
  );
}

export function ArcabitFeaturesSection() {
  const features = [
    // { title: "Menadżer procesów", icon: ListChecks, detail: "Podgląd i kontrola procesów oraz usług systemowych z podświetleniem podejrzanych aktywności." },
    // { title: "Kwarantanna", icon: ShieldAlert, detail: "Izoluje podejrzane pliki, umożliwiając ich bezpieczne przywracanie lub trwałe usunięcie." },
    // { title: "Czyszczenie systemu", icon: Zap, detail: "Usuwa zbędne elementy i ślady po złośliwym oprogramowaniu, poprawiając stabilność systemu." },
    // { title: "Arcabit Rescue Disc", icon: HardDrive, detail: "Nośnik ratunkowy do usuwania zagrożeń poza systemem operacyjnym." },
  ];

  return (
    <section className=" w-full bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
    <div className=" group relative h-[70vh] w-full rounded-none bg-[#f6f6f6] [perspective:1200px]">
      <div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        onKeyDown={onKeyDown}
        onClick={() => setFlipped((s) => !s)}
        className="relative h-full w-full rounded-none transition-transform duration-500 transform-gpu [transform-style:preserve-3d] ring-1 ring-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff1a2d]"
        style={{ transform: flipped ? "rotateY(180deg)" : undefined }}
      >
        <div className="absolute inset-0 rounded-none bg-[#f6f6f6] px-6 pt-16 [backface-visibility:hidden]">
          <div className="flex h-full flex-col items-start justify-start gap-4 text-left">
            <Icon className="h-10 w-10 text-[#ff1a2d]" aria-hidden="true" />
            <h3 className="mt-2 text-[16px] font-semibold text-[#0f0f0f]">{title}</h3>
          </div>
        </div>
        <div className="absolute inset-0 rounded-none bg-[#ff1a2d] px-6 pt-16 text-[14px] text-white ring-1 ring-black/5 [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div className="flex h-full items-start justify-start text-left">
            <p className="leading-relaxed">{detail}</p>
          </div>
        </div>
      </div>
      <style>{`
        @media (hover: hover) and (pointer: fine) {
          .group:hover > div[role='button'] { transform: rotateY(180deg); }
        }
      `}</style>
    </div>
  );
}

function ArcabitCTASection() {
  return (
    <section className=" relative w-full h-screen overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage: "url('src/assets/ByingImage.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "75% center",
        }}
      />
      <div className="absolute inset-0 bg-[#d61f2b] mix-blend-multiply" />
      <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_50%_0%,rgba(0,0,0,.12),transparent_70%)]" />

      <div className="relative mx-auto max-w-6xl px-6 py-24 lg:px-8 ">
        <div className="max-w-xl text-white ">
          <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Arcabit Internet Security</h2>
          <p className="mt-3 text-white/95">Ochrona przed wirusami i zagrożeniami z sieci</p>
          <a
            href="#kup"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-black px-5 py-2 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(0,0,0,.35)] ring-1 ring-white/10 transition hover:opacity-90 active:translate-y-px"
          >
            I'm bying
            <span className="ml-1 inline-flex h-5 w-9 items-center justify-center rounded-full bg-[#1f2937]">
              <ArrowRight className="h-4 w-4 text-white" />
            </span>
          </a>
        </div>
      </div>
      <div className="h-4 w-full" />
    </section>
  );
}

