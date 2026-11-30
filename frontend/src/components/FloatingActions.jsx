import { Phone, MessageCircle } from "lucide-react";
import { useSettings } from "../context/SettingsContext";
import { buildWhatsAppUrl } from "../utils/whatsapp";

export default function FloatingActions() {
  const { settings } = useSettings();
  const whatsappHref = buildWhatsAppUrl(settings.whatsapp_number);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-3">
      {/* Mobile-friendly Call button */}
      <a
        href={`tel:${settings.phone}`}
        aria-label={`Call ${settings.business_name}`}
        className="sm:hidden inline-flex items-center justify-center w-13 h-13 p-3.5 rounded-full bg-burgundy text-gold border-2 border-gold shadow-lg hover:bg-burgundy-light transition-transform hover:scale-105"
      >
        <Phone className="w-6 h-6" />
      </a>

      {/* Floating WhatsApp button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full bg-[#25D366] text-white font-semibold text-sm shadow-lg hover:bg-[#1ebe5d] transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
