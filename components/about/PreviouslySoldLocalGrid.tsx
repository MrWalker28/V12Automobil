import Image from "next/image";
import { PREVIOUSLY_SOLD_STOCKS } from "@/lib/data";

export default function PreviouslySoldLocalGrid() {
  const total = PREVIOUSLY_SOLD_STOCKS.length;

  return (
    <>
      {total > 0 && (
        <p className="mx-auto max-w-7xl px-6 py-4 text-md text-neutral-200">
          {`Showing 1 to ${total} of ${total} results`}
        </p>
      )}
      <section className="mx-auto max-w-7xl border-t border-white/10 px-6 py-24">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {PREVIOUSLY_SOLD_STOCKS.map((item) => (
            <div
              key={item.name}
              className="overflow-hidden rounded-lg border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-rosso/50"
            >
              <div className="relative flex aspect-4/3 items-center justify-center bg-linear-to-br from-white/10 to-transparent">
                <span className="absolute left-3 top-3 z-10 rounded-full bg-rosso px-3 py-1 font-display text-[11px] font-bold uppercase tracking-widest text-white">
                  Sold
                </span>
                <Image
                  src={item.imgSrc}
                  alt={item.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-2 p-4">
                <h3 className="font-display text-xl text-bianco">
                  {item.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
