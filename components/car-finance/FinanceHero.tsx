import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import RepresentativeApr from "@/components/finance/RepresentativeApr";

export default function FinanceHero({
  current,
  eyebrow,
  title,
  intro,
  heroLabel,
  imageSrc,
  ctaHref = "/car-finance/apply-for-finance",
  ctaLabel = "Apply for Finance",
}: {
  current: string;
  eyebrow: string;
  title: string;
  intro: string;
  heroLabel: string;
  imageSrc?: string;
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16">
      <nav className="mb-8 font-serif text-xs text-muted">
        <Link href="/" className="transition-colors hover:text-rosso">
          Home
        </Link>
        <span className="mx-2 opacity-50">/</span>
        <Link
          href="/car-finance"
          className="transition-colors hover:text-rosso"
        >
          Car Finance
        </Link>
        <span className="mx-2 opacity-50">/</span>
        <span className="text-bianco">{current}</span>
      </nav>

      <header className="mb-8 max-w-3xl">
        <p className="font-display text-lg uppercase tracking-wider text-rosso">{eyebrow}</p>
        <h1 className="mt-2 font-display text-5xl text-bianco sm:text-7xl">{title}</h1>
        <p className="mt-4 font-serif text-lg leading-relaxed text-bianco/85">{intro}</p>
      </header>

      <div className="relative mb-10 flex aspect-21/9 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-linear-to-br from-white/10 to-transparent text-xs uppercase tracking-widest text-bianco/40">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt=""
            fill
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        ) : (
          heroLabel
        )}
      </div>

      <div className="mb-10 flex flex-col items-center justify-between gap-6 rounded-lg border border-white/10 bg-white/5 p-6 text-center sm:flex-row sm:p-8 sm:text-left">
        <div>
          <h2 className="font-display text-xl text-bianco sm:text-2xl">
            Ready to apply?
          </h2>
          <p className="mt-1.5 font-serif text-sm text-muted">
            Share your details and our finance team will be in touch with
            options tailored to you.
          </p>
          <RepresentativeApr className="mt-2" />
        </div>
        <Link
          href={ctaHref}
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-rosso px-8 py-3 font-display text-sm uppercase tracking-[0.15em] text-white transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-rosso/25"
        >
          {ctaLabel}
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
