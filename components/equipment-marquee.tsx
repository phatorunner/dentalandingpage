import Image from "next/image";

const SUPPLIERS = [
  { name: "Dentsply Sirona", src: "/logos/dentsply-sirona.png" },
  { name: "KaVo Dental", src: "/logos/kavo.png" },
  { name: "Straumann", src: "/logos/straumann.png" },
  { name: "Ivoclar", src: "/logos/ivoclar.png" },
  { name: "Nobel Biocare", src: "/logos/nobel-biocare.png" },
  { name: "Align Technology", src: "/logos/align.png" },
] as const;

const TRACK_ITEMS = [...SUPPLIERS, ...SUPPLIERS];

export function EquipmentMarquee() {
  return (
    <section
      aria-label="Authorized dental equipment suppliers"
      className="w-full py-5 sm:py-6"
    >
      <div className="mx-auto w-full max-w-[1400px] px-4 sm:pl-7 sm:pr-3 xl:pl-10 xl:pr-6">
        <p className="text-left text-[11px] font-normal tracking-[0.01em] text-[#0B1D1E]/45">
          Authorized supplier of
        </p>

        <div className="denta-marquee-viewport mt-4 overflow-hidden">
          <div className="denta-marquee-track items-center">
            <ul className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16">
              {TRACK_ITEMS.map((brand, idx) => (
                <li
                  key={`${brand.name}-${idx}`}
                  className="flex shrink-0 items-center justify-center"
                >
                  <Image
                    src={brand.src}
                    alt={idx < SUPPLIERS.length ? brand.name : ""}
                    aria-hidden={idx >= SUPPLIERS.length || undefined}
                    width={160}
                    height={36}
                    className="h-7 w-auto object-contain opacity-75 grayscale transition-all duration-200 hover:opacity-100 hover:grayscale-0 sm:h-8"
                  />
                </li>
              ))}
            </ul>

            <ul
              aria-hidden="true"
              className="denta-marquee-duplicate flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
            >
              {TRACK_ITEMS.map((brand, idx) => (
                <li
                  key={`${brand.name}-dup-${idx}`}
                  className="flex shrink-0 items-center justify-center"
                >
                  <Image
                    src={brand.src}
                    alt=""
                    width={160}
                    height={36}
                    className="h-7 w-auto object-contain opacity-75 grayscale transition-all duration-200 hover:opacity-100 hover:grayscale-0 sm:h-8"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
