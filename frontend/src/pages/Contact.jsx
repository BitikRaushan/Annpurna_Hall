import { Link } from "react-router-dom";
import { MapPin, Phone, MessageCircle, User, ExternalLink } from "lucide-react";
import { useSettings } from "../context/SettingsContext";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import SEOHead from "../components/SEOHead";

export default function Contact() {
  const { settings } = useSettings();
  const whatsappHref = buildWhatsAppUrl(settings.whatsapp_number);

  return (
    <div className="bg-ivory min-h-screen">
      <SEOHead
        title="Contact Us & Location"
        description="Contact Annapurna Hall (अन्नपूर्णा हॉल), Proprietor Ajay Kumar, on Patna–Daniyawan–Samsera Road, Bihar. Call or WhatsApp 7631282611 for booking enquiries."
        path="/contact"
      />

      <section className="bg-burgundy text-cream py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">
            Reach Out
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mt-2">
            Contact {settings.business_name}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-cream/85">
            We welcome phone calls, WhatsApp messages, and in-person venue visits.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-7 gold-border-frame space-y-6">
            <h2 className="font-display text-2xl font-bold text-burgundy">
              Venue Details
            </h2>

            <div className="space-y-4 text-sm text-brown">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-burgundy">Proprietor</div>
                  <div>{settings.proprietor_name}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-burgundy">Phone / WhatsApp</div>
                  <a
                    href={`tel:${settings.phone}`}
                    className="hover:text-burgundy underline decoration-gold/60"
                  >
                    {settings.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-burgundy">Address</div>
                  <div>{settings.address}</div>
                  {settings.address_hindi && (
                    <div className="text-xs text-brown-muted mt-0.5">
                      {settings.address_hindi}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:${settings.phone}`}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-burgundy text-cream font-semibold text-sm hover:bg-burgundy-light transition-colors"
              >
                <Phone className="w-4 h-4 text-gold" />
                <span>Call Now</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1ebe5d] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-7 gold-border-frame flex flex-col justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-burgundy mb-3">
                Directions &amp; Venue Visit
              </h2>
              <p className="text-sm text-brown-muted leading-relaxed">
                Annapurna Hall is situated along the Patna–Daniyawan–Samsera Road in Bihar. Open our location link in Google Maps or submit a booking enquiry before visiting so we can welcome you personally.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <a
                href={settings.google_maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-cream text-burgundy font-semibold text-sm border border-gold/50 hover:bg-gold/20 transition-colors"
              >
                <MapPin className="w-4 h-4 text-gold-dark" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <Link
                to="/enquire"
                className="w-full block text-center px-5 py-3.5 rounded-xl bg-burgundy text-cream font-semibold text-sm hover:bg-burgundy-light transition-colors"
              >
                Schedule an Enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
