import Image from "next/image";
import { Suspense } from "react";
import { Logo } from "@/components/logo";
import visorArtwork from "@/public/images/hero-visor-v2.webp";

/** Split-screen frame for the Clerk sign-in and sign-up pages. */
export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Logo />
        <div className="flex flex-1 flex-col items-center justify-center py-12">
          {/* Clerk's catch-all components read the request, so they need a Suspense boundary under cacheComponents. */}
          <Suspense fallback={<div className="skeleton h-[420px] w-full max-w-sm rounded-xl" />}>{children}</Suspense>
        </div>
      </div>

      <div className="relative hidden overflow-hidden border-l border-white/5 lg:block">
        {/* A 16:9 image may need more pixels to cover the panel height than its width. */}
        <Image
          src={visorArtwork}
          alt=""
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) max(50vw, 178svh), 0px"
          className="object-cover object-[78%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        <p className="absolute right-12 bottom-12 left-12 font-display text-3xl leading-tight font-semibold uppercase tracking-tight">
          Your agent shops. <span className="text-chrome">You decide.</span>
        </p>
      </div>
    </main>
  );
}
