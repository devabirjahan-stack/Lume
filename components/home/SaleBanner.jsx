"use client";

import Image from "next/image";
import ArrowCircle from "../ui/ArrowCircle";
import useCountdown from "../../hooks/useCountdown";

// One dark box of the countdown, e.g. "12 / Days".
function CountdownBox(props) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.06] px-2 py-3">
      <span className="font-serif text-2xl leading-none tabular-nums">{props.value}</span>
      <span className="mt-2 text-[10px] text-white/60">{props.label}</span>
    </div>
  );
}

function Countdown() {
  const time = useCountdown();
  return (
    <div className="mt-6 grid max-w-[300px] grid-cols-4 gap-2">
      <CountdownBox value={time.days} label="Days" />
      <CountdownBox value={time.hours} label="Hours" />
      <CountdownBox value={time.minutes} label="Mins" />
      <CountdownBox value={time.seconds} label="Secs" />
    </div>
  );
}

// The dark sale banner with the live countdown.
export default function SaleBanner() {
  return (
    <section id="sale" className="bg-cream">
      <div className="mx-auto max-w-page px-4 py-6 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 overflow-hidden rounded-3xl bg-ink text-white lg:grid-cols-2">
          <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-14">
            <p className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.15em] text-lime">
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              Limited time offer
            </p>

            <h2 className="mt-6 font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl">
              Summer sale —
              <br />
              <em className="italic">up to 30% off</em>
            </h2>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/70">
              Our biggest markdowns of the season on accessories, bags and linen essentials. While
              stocks last.
            </p>

            <Countdown />

            <a
              href="#best-sellers"
              className="mt-6 inline-flex w-fit items-center gap-3 rounded-full bg-lime py-2 pl-5 pr-2 text-xs font-medium text-ink transition-colors hover:bg-[#E0FF82]"
            >
              Shop the sale
              <ArrowCircle size="h-7 w-7" colors="bg-ink text-lime" direction="right" />
            </a>
          </div>

          <div className="relative min-h-[340px] sm:min-h-[420px] lg:min-h-[480px]">
            <Image
              src="/images/category-accessories.png"
              alt="Accessories from the summer sale"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
