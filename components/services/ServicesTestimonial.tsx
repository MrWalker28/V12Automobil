import { Star } from "lucide-react";

export default function ServicesTestimonial() {
  return (
    <section className="mx-auto max-w-6xl border-t border-white/10 px-6 py-20">
      <div className="mx-auto max-w-2xl rounded-lg border border-white/10 bg-white/5 p-10 text-center sm:p-12">
        <div className="mb-5 flex justify-center gap-1 text-rosso">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-5 fill-rosso" />
          ))}
        </div>
        <p className="font-serif text-lg italic leading-relaxed text-bianco/85">
          Absolutely thrilled with my new car. Max was brilliant from the
          initial call right the way through to handover even though when i went
          to collect the car he was abroad, still kept the communication. I was
          apprehensive about buying a car I hadn’t seen and travelling from
          Birmingham to London, but Max was honest from the get go and the car
          was everything he said and some. At handover Max left us in the safe
          hands of Josh who was equally as attentive. Been a pleasure buying
          from V12 and god willing will be back to buy something else. Thanks
          again Gents 🙏🏽
        </p>
        <p className="mt-6 text-xs uppercase tracking-wide text-muted">
          Ashok Bhandari · a month ago
        </p>
      </div>
    </section>
  );
}
