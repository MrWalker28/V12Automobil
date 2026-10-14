import { Star } from "lucide-react";
import TrustindexWidget from "./TrustindexWidget";
import { BROKER_STATEMENT, REPRESENTATIVE_APR } from "@/lib/compliance";

export default function WhyV12Section() {
  return (
    <section className="mx-auto max-w-6xl border-t border-white/10 px-6 py-24">
      <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="space-y-5 font-serif text-lg leading-relaxed text-bianco/85">
          <p>
            At V12 Automobil, we believe buying a vehicle should be an exciting
            and enjoyable experience. We combine carefully selected quality
            vehicles, tailored finance solutions, and exceptional customer
            service to help every customer find the right car with complete
            confidence.
          </p>
          <p>
            Representative {REPRESENTATIVE_APR}% APR. {BROKER_STATEMENT}.
          </p>
          <p>
            Our commitment to transparency, professionalism, and attention to
            detail means you can expect a seamless journey from your first
            inquiry through to driving away in your new vehicle. Our Expert team
            is dedicated in delivering a service you can trust.
          </p>
          <p>
            Because at V12 Automobil,
            <strong className="font-semibold text-bianco">
              it&apos;s not just about cars it&apos;s about people,
              relationships and creating an experience that exceeds
              expectations.
            </strong>
          </p>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/5 p-8 text-center">
          <div className="mb-4 flex justify-center gap-1 text-rosso">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-5 fill-rosso" />
            ))}
          </div>
          <h3 className="font-display text-lg text-bianco">
            Rated by Our Customers
          </h3>
          <TrustindexWidget />
        </div>
      </div>
    </section>
  );
}
