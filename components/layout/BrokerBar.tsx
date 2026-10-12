import { BROKER_STATEMENT } from "@/lib/compliance";

// Required at the top of the site (home, vehicle and Why V12 pages). Rendered
// inside the header so it shares its transparent background. Fixed height
// (h-7) because the home hero offsets itself by the header + bar height.
export default function BrokerBar() {
  return (
    <div className="flex h-7 items-center justify-center px-6 text-center font-serif text-xs tracking-wide text-bianco/80">
      {BROKER_STATEMENT}
    </div>
  );
}
