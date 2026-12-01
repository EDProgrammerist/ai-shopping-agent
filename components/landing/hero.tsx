import { ArrowRight, CirclePlay } from "lucide-react";
import { Barlow_Condensed } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import heroImage from "@/public/images/hero-visor-v2.webp";

const heroDisplay = Barlow_Condensed({
  subsets: ["latin"],
  weight: "600",
});
const artworkFit = "object-cover object-[83%_top] lg:object-top";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-background lg:flex lg:min-h-[max(44rem,100svh)] lg:items-center">
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 pb-6 sm:pt-32 lg:pt-28 lg:pb-20">
        <div className="lg:w-[57%]">
          <h1
            id="hero-heading"
            className={`${heroDisplay.className} text-[clamp(2.25rem,12.6vw,5.125rem)] leading-[0.96] tracking-[-0.01em] uppercase lg:text-[clamp(3.75rem,7.1vw,6.625rem)]`}
          >
            <span className="block">Meet your</span>{" "}
            <span className="block text-[#bec9d6]">shopping agent.</span>
          </h1>

          <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-foreground/75 sm:mt-6 sm:text-lg">
            An AI that opens a real browser, searches Target for you, compares the options and
            adds the best pick to your cart. You watch every click.
          </p>

          <div className="mt-7 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
            <Link
              href="/sign-up"
              className="group inline-flex min-h-12 items-center gap-2.5 rounded-md bg-foreground px-4 text-xs font-semibold tracking-[0.08em] text-background uppercase transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:gap-3 sm:px-6"
            >
              Start for free
              <ArrowRight aria-hidden className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
            </Link>
            <a
              href="#demo"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-md border border-foreground/30 px-4 text-xs font-semibold tracking-[0.08em] text-foreground uppercase transition-colors hover:border-foreground/55 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand sm:gap-3 sm:px-6"
            >
              <CirclePlay aria-hidden className="size-[18px]" />
              See it in action
            </a>
          </div>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none relative aspect-[10/9] sm:aspect-[3/2] lg:absolute lg:inset-x-0 lg:top-10 lg:bottom-0 lg:aspect-auto">
        <Image
          src={heroImage}
          alt=""
          fill
          fetchPriority="high"
          loading="eager"
          sizes="100vw"
          className={artworkFit}
        />
        <video
          data-src="/videos/hero-visor.mp4"
          className={`absolute inset-0 size-full opacity-0 data-[playing]:opacity-100 motion-reduce:hidden ${artworkFit}`}
          loop
          muted
          playsInline
          preload="none"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--color-background),transparent_9%,transparent_82%,var(--color-background))] lg:bg-[linear-gradient(to_right,var(--color-background),transparent_34%),linear-gradient(to_bottom,var(--color-background),transparent_11%,transparent_84%,var(--color-background))]" />
      </div>
    </section>
  );
}
