import { cn } from "@/lib/utils";
import { BROKER_STATEMENT, REPRESENTATIVE_APR } from "@/lib/compliance";

// Compliance: show next to anything that invites the customer to use our
// finance services ("Ready to apply?" prompts and similar calls to action).
export default function RepresentativeApr({
  className,
}: {
  className?: string;
}) {
  return (
    <p className={cn("font-serif text-sm text-bianco", className)}>
      <span className="font-bold">
        Representative {REPRESENTATIVE_APR}% APR.
      </span>{" "}
      {BROKER_STATEMENT}.
    </p>
  );
}
