import { WhatsAppIcon } from "@/components/icons/SocialIcons";
import { CONTACT } from "@/lib/data";

const DEFAULT_MESSAGE =
  "Hi, I'm interested in one of your cars — could you help me with more information?";

export default function WhatsAppFloatButton() {
  const href = `https://wa.me/${CONTACT.phone.replace(/\D/g, "")}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message us on WhatsApp"
      className="fixed right-6 bottom-6 z-40 flex items-center gap-2 rounded-full text-verde shadow-[0_-4px_12px_-2px_rgba(0,149,63,0.4)] transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_-4px_5px_rgba(0,149,63,0.7)] sm:border sm:border-white/15 sm:bg-verde sm:px-5 sm:py-3.5 sm:text-white sm:shadow-[0_-8px_20px_-4px_rgba(0,149,63,0.3)] sm:hover:border-white/30 sm:hover:shadow-[0_-10px_30px_-4px_rgba(0,149,63,0.6)]"
    >
      <WhatsAppIcon className="size-10 sm:size-5" />
      <span className="hidden font-bold text-sm uppercase tracking-widest sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
