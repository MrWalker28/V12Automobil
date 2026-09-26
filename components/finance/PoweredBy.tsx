import { cn } from "@/lib/utils";

export default function PoweredBy({
  lender,
  className,
}: {
  lender?: string | null;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-serif text-xs uppercase tracking-[0.2em] text-muted/60",
        className,
      )}
    >
      Powered by{" "}
      <span className="font-bold text-bianco/80">
        {lender || "JBR Capital"}
      </span>
    </p>
  );
}
