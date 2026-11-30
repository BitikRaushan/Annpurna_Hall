import { Link } from "react-router-dom";
import { MapPin, Phone, MessageCircle, User } from "lucide-react";
import { useSettings } from "../context/SettingsContext";
import { buildWhatsAppUrl } from "../utils/whatsapp";

export default function Footer() {
  const { settings } = useSettings();
  const whatsappHref = buildWhatsAppUrl(settings.whatsapp_number);

  return (
    <footer className="bg-burgundy text-cream border-t-2 border-gold/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Brand Summary */}
          <div>
            <h2 className="font-display text-2xl font-bold text-gold">
              {settings.business_name}
            </h2>
            <p className="text-sm text-cream/80 mt-0.5">{settings.business_name_hindi}</p>
            <p className="mt-4 text-sm text-cream/85 leading-relaxed">
              A warm, traditional Indian banquet hall for weddings, receptions,
              birthday parties, anniversaries, and corporate gatherings.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-sm text-cream/90">
              <User className="w-4 h-4 text-gold shrink-0" />
              <span>Proprietor: {settings.proprietor_name}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-gold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-cream/85 hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-cream/85 hover:text-gold transition-colors">
                  About Annapurna Hall
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-cream/85 hover:text-gold transition-colors">
                  Services &amp; Facilities
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-cream/85 hover:text-gold transition-colors">
                  Photo Gallery
                </Link>
              </li>
              <li>
                <Link to="/packages" className="text-cream/85 hover:text-gold transition-colors">
                  Event Packages
                </Link>
              </li>
              <li>
                <Link to="/enquire" className="text-cream/85 hover:text-gold transition-colors">
                  Booking Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Location */}
          <div>
            <h3 className="font-display text-lg font-semibold text-gold mb-4">
              Contact &amp; Location
            </h3>
            <div className="space-y-3 text-sm text-cream/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={`tel:${settings.phone}`}
                  className="hover:text-gold transition-colors"
                >
                  {settings.phone}
                </a>
              </div>
              <div className="pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gold text-burgundy font-semibold text-sm hover:bg-gold-light transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gold/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-cream/70">
          <p>
            © {new Date().getFullYear()} {settings.business_name} ({settings.business_name_hindi}). All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/contact" className="hover:text-gold transition-colors">
              Contact Us
            </Link>
            <Link to="/admin/login" className="hover:text-gold transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
