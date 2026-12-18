import Link from "next/link";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";

export default function AboutSection() {
  return (
    <section className="mx-auto max-w-4xl px-6 pt-24 text-center">
      <FadeIn>
        <p className="font-display text-3xl text-primary eyebrow mb-3">
          We Are
        </p>
        <h2 className="font-display mb-8 text-5xl text-bianco sm:text-7xl">
          More Than Just Cars.
        </h2>
      </FadeIn>
      <StaggerGroup className="space-y-5 font-serif text-lg leading-relaxed text-bianco/85">
        <StaggerItem>
          <p>
            V12 Automobil is a prestige and performance car dealer in London.
            We drive and assess every car in our{" "}
            <Link className="underline" href="/inventory">current collection</Link>.
            Tell us how you plan to use yours, from the daily commute to a
            weekend on the road, and we can talk through the specification.
          </p>
        </StaggerItem>
        <StaggerItem>
          <p>
            Looking for a particular engine, colour or factory option?
            Send your shortlist to our{" "}
            <Link className="underline" href="/services/vehicle-sourcing">vehicle sourcing team</Link>
            {" "}with your budget and the details you would keep flexible.
          </p>
        </StaggerItem>
      </StaggerGroup>
    </section>
  );
}
