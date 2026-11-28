import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, ScanFace } from "lucide-react";
import { INDUSTRIES } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[min(850px,100svh)] flex-col overflow-hidden bg-ground text-cream">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <Image
          src="/images/arrival.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[58%_42%] opacity-80"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,31,36,.97)_0%,rgba(3,31,36,.83)_34%,rgba(3,31,36,.28)_72%,rgba(3,31,36,.08)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(3,31,36,.96)_0%,rgba(3,31,36,.12)_45%,rgba(3,31,36,.2)_100%)]" />
      </div>

      <div className="mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-12 px-6 pb-10 pt-28 sm:px-10 md:grid-cols-[1.25fr_.75fr] md:px-14 lg:px-20">
        <div className="max-w-[760px]">
          <p className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.08] px-4 py-2 text-[11px] font-semibold uppercase tracking-[.19em] text-cream/90 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-apricot shadow-[0_0_12px_rgba(255,204,153,.8)]" />
            Presence, understood.
          </p>
          <h1 className="max-w-[780px] font-display text-[clamp(3.2rem,6vw,6.8rem)] font-medium leading-[.92] tracking-[-.065em] text-cream">
            Know who is
            <br />
            <span className="text-apricot">here.</span> And when.
          </h1>
          <p className="mt-8 max-w-[510px] text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
            Thoughtful access and attendance technology for the places that matter. Recognise every arrival, keep a clear record, and know what is happening at your entrance.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/contact" className="btn group min-h-14 border-apricot bg-apricot px-7 text-teal shadow-[0_12px_38px_rgba(234,166,82,.2)] hover:border-cream hover:bg-cream">
              Let&apos;s talk about your site <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link href="/how-it-works" className="group inline-flex min-h-12 items-center gap-2 px-2 text-sm font-medium text-cream/90 transition-colors hover:text-apricot">
              Explore the system <ArrowDownRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </Link>
          </div>
        </div>

        <div className="hidden justify-end md:flex">
          <div className="w-[min(100%,320px)] rounded-2xl border border-white/20 bg-[linear-gradient(145deg,rgba(255,255,255,.14),rgba(255,255,255,.055))] p-5 shadow-[0_28px_90px_rgba(0,0,0,.24)] backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <span className="text-xs font-medium tracking-wide text-cream/75">SMART VIZION · GATE 01</span>
              <span className="flex items-center gap-2 text-[11px] font-medium text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> LIVE</span>
            </div>
            <div className="flex items-center gap-4 py-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-apricot/30 bg-apricot/10 text-apricot"><ScanFace className="h-7 w-7" strokeWidth={1.5} /></div>
              <div><p className="font-display text-lg font-medium text-cream">Entry recognised</p><p className="mt-1 text-xs text-cream/60">Attendance recorded automatically</p></div>
            </div>
            <div className="flex items-end justify-between border-t border-white/15 pt-4">
              <div><p className="text-[10px] uppercase tracking-[.16em] text-cream/55">Your entrance</p><p className="mt-1 text-sm text-cream/90">Clear. Connected. In control.</p></div>
              <span className="font-display text-2xl tracking-tight text-apricot">01<span className="text-sm"> / 03</span></span>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1440px] px-6 pb-6 sm:px-10 md:px-14 lg:px-20">
        <div className="flex items-center justify-between border-t border-white/20 py-4">
          <p className="text-[10px] font-medium uppercase tracking-[.2em] text-cream/55">One system, many places</p>
          <span className="hidden text-[10px] uppercase tracking-[.16em] text-cream/45 sm:inline">Designed for real life across East Africa</span>
        </div>
        <ul className="grid gap-1 sm:grid-cols-3 sm:gap-5">
          {INDUSTRIES.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="group flex min-h-12 items-center justify-between border-b border-white/10 py-2 text-sm text-cream/80 transition-colors hover:border-apricot/70 hover:text-cream sm:border-0 sm:py-0">
                <span>{s.label}</span><ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-cream/45 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-apricot" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
