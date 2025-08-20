import { MonitorCheck, Cpu, FileLock, Monitor, ArrowLeftRight, LockKeyhole } from "lucide-react";

/**
 * Arcabit-style top feature band with scalloped transition
 * - Dark band with 2 rows × 3 items (icons in red circles + white labels)
 * - Exact curved "notch" separator into the white section below
 * - TailwindCSS + React, no external CSS
 */
export default function Features() {
  const items = [
    { icon: MonitorCheck, label: "Zaawansowana ochrona\nstacji roboczych" },
    { icon: Cpu, label: "Dwa silniki\nantywirusowe" },
    { icon: FileLock, label: "Mechanizm\nSafeStorage" },
    { icon: Monitor, label: "Kontrola\ndostępu" },
    { icon: ArrowLeftRight, label: "Dwukierunkowa\nzapora sieciowa" },
    { icon: LockKeyhole, label: "Zarządzanie\nbezpieczeństwem" },
  ];

  return (
    <section className="relative isolate w-full">
      {/* DARK BAND */}
      <div className="relative z-0 w-full bg-[#1f1f1f]">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-16">
            {items.map(({ icon: Icon, label }, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                {/* Icon in a soft dark-red circle with faint ring */}
                <div className="grid h-20 w-20 place-items-center rounded-full bg-[#ff1a2d]/8 ring-1 ring-[#ff1a2d]/25 shadow-[inset_0_0_0_6px_rgba(255,26,45,0.06)]">
                  <Icon className="h-10 w-10 text-[#ff2a3a]" strokeWidth={1.8} />
                </div>
                {/* Two-line white label */}
                <p className="mt-4 whitespace-pre-line text-[18px] font-semibold leading-tight text-white">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* SCALLOPED SEPARATOR (centered notch) */}
        <div className="relative h-10">
          {/* This SVG draws a white top edge with a centered upward semicircle notch */}
          <svg
            className="absolute bottom-0 left-0 h-10 w-full"
            viewBox="0 0 1440 80"
            preserveAspectRatio="none"
          >
            {/* White shape sits above the next section, creating the notch */}
            <path
              d="
                M0,80 
                H1440 
                V0 
                H880 
                C820,0 770,30 720,80 
                C670,30 620,0 560,0 
                H0 
                Z
              "
              fill="#ffffff"
            />
          </svg>
        </div>
      </div>

      {/* WHITE SECTION BELOW (headline exactly like screenshot) */}
      <div className="relative z-10 bg-white">
        <div className="mx-auto max-w-6xl px-6 pt-10 pb-6">
          <h2 className="text-center text-[42px] font-medium leading-tight text-[#111]">
            
          </h2>
        </div>
      </div>
    </section>
  );
}