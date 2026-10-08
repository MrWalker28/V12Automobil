import { BROKER_STATEMENT } from "@/lib/compliance";

// Required at the top of the site (home, vehicle and Why V12 pages).
export default function BrokerBar() {
  return (
    <div className="bg-black px-6 py-1.5 text-center font-serif text-xs tracking-wide text-bianco/80">
      {BROKER_STATEMENT}
    </div>
  );
}
