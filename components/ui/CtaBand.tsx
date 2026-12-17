import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT } from "@/lib/data";
import RepresentativeApr from "@/components/finance/RepresentativeApr";

export default function CtaBand({
  id = "contact",
  heading = "Contact Us",
  copy = "Speak to our team about buying, selling or financing your next car.",
  showRepresentativeApr = true,
}: {
  id?: string;
  heading?: string;
  copy?: string;
  showRepresentativeApr?: boolean;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 pb-24 pt-4 sm:pb-28">
      <div className="flex flex-col items-center justify-between gap-6 rounded-lg border border-white/10 bg-white/5 p-10 text-center sm:flex-row sm:text-left">
        <div>
          <h3 className="font-display text-2xl text-bianco">{heading}</h3>
          <p className="mt-2 font-serif text-sm text-muted">{copy}</p>
          {showRepresentativeApr && <RepresentativeApr className="mt-2" />}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            size="lg"
            className="px-6"
            nativeButton={false}
            render={
              <Link href={`tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`} />
            }
          >
            <Phone className="size-4" />
            {CONTACT.phone}
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="px-6"
            nativeButton={false}
            render={<Link href={`mailto:${CONTACT.email}`} />}
          >
            <Mail className="size-4" />
            {CONTACT.email}
          </Button>
        </div>
      </div>
    </section>
  );
}
