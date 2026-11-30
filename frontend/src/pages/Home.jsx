import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  MessageCircle,
  CalendarHeart,
  Utensils,
  Sparkles,
  Building2,
  ArrowRight,
  Quote
} from "lucide-react";
import api from "../api/client";
import { useSettings } from "../context/SettingsContext";
import {
  DEFAULT_SERVICES,
  DEFAULT_PACKAGES,
  DEFAULT_GALLERY_IMAGES
} from "../data/defaults";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import SEOHead from "../components/SEOHead";
import ServiceCard from "../components/ServiceCard";
import PackageCard from "../components/PackageCard";

export default function Home() {
  const { settings } = useSettings();
  const [services, setServices] = useState(DEFAULT_SERVICES);
  const [packages, setPackages] = useState(DEFAULT_PACKAGES.slice(0, 3));
  const [gallery, setGallery] = useState(DEFAULT_GALLERY_IMAGES.slice(0, 6));
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const [srvRes, pkgRes, galRes, testRes] = await Promise.allSettled([
          api.get("/services"),
          api.get("/packages"),
          api.get("/gallery"),
          api.get("/testimonials")
        ]);

        if (srvRes.status === "fulfilled" && srvRes.value.data?.length) {
          setServices(srvRes.value.data.filter((s) => s.is_active));
        }
        if (pkgRes.status === "fulfilled" && pkgRes.value.data?.length) {
          setPackages(pkgRes.value.data.filter((p) => p.is_active).slice(0, 3));
        }
        if (galRes.status === "fulfilled" && galRes.value.data?.length) {
          setGallery(galRes.value.data.slice(0, 6));
        }
        if (testRes.status === "fulfilled" && Array.isArray(testRes.value.data)) {
          setTestimonials(testRes.value.data.filter((t) => t.is_active));
        }
      } catch {
        // Fallback defaults remain active
      }
    };
    loadHomeData();
  }, []);

  const whatsappHref = buildWhatsAppUrl(settings.whatsapp_number);

  return (
    <div>
      <SEOHead
        title="Banquet & Marriage Hall on Patna–Daniyawan–Samsera Road"
        description="Celebrate weddings, receptions, birthday parties, anniversaries, catering, decoration, and corporate events at Annapurna Hall (अन्नपूर्णा हॉल), Patna–Daniyawan–Samsera Road, Bihar."
        path="/"
      />

      {/* Hero Section */}
      <section className="relative bg-burgundy text-cream overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=80"
            alt="Annapurna Hall banquet interior"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-burgundy/80 via-burgundy/75 to-burgundy" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-burgundy-dark/80 border border-gold/50 text-gold text-xs sm:text-sm font-medium mb-6">
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{settings.address}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-cream leading-tight">
              {settings.hero_heading_hindi}
            </h1>
            <p className="mt-3 font-display text-xl sm:text-2xl text-gold font-semibold">
              {settings.hero_heading_english}
            </p>

            <p className="mt-5 text-sm sm:text-base text-cream/90 leading-relaxed">
              {settings.hero_description_hindi}
            </p>
            <p className="mt-2 text-sm sm:text-base text-cream/80 leading-relaxed">
              {settings.hero_description}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/enquire"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gold text-burgundy font-bold text-base hover:bg-gold-light transition-colors shadow-lg"
              >
                Book Your Event
              </Link>
              <Link
                to="/gallery"
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl border-2 border-gold/70 text-cream font-semibold text-base hover:bg-gold/15 transition-colors"
              >
                Explore Our Hall
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction to Annapurna Hall */}
      <section className="py-14 sm:py-20 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="traditional-divider text-gold-dark text-xs uppercase tracking-[0.2em] font-semibold mb-3">
            Welcome to {settings.business_name}
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-burgundy">
            Traditional Warmth Meets Modern Hospitality
          </h2>
          <p className="mt-4 text-base sm:text-lg text-brown-muted leading-relaxed">
            {settings.about_intro}
          </p>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { icon: CalendarHeart, title: "Weddings & Rituals", sub: "Ceremonies & Receptions" },
              { icon: Sparkles, title: "Custom Decoration", sub: "Floral, Stage & Lighting" },
              { icon: Utensils, title: "Vegetarian Catering", sub: "Hygienic Festive Menus" },
              { icon: Building2, title: "Family & Corporate", sub: "Birthdays & Seminars" }
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 gold-border-frame text-center"
              >
                <div className="w-11 h-11 mx-auto rounded-full bg-cream flex items-center justify-center text-burgundy mb-3">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-base font-bold text-burgundy">
                  {item.title}
                </h3>
                <p className="text-xs text-brown-muted mt-1">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Categories & Services */}
      <section className="py-14 sm:py-20 bg-cream/45 border-y border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold">
                Proposed Services &amp; Facilities
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-burgundy mt-1">
                Everything You Need Under One Roof
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:text-gold-dark"
            >
              <span>View all services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Gallery */}
      <section className="py-14 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold">
                Venue &amp; Setup Previews
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-burgundy mt-1">
                Featured Gallery
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:text-gold-dark"
            >
              <span>Explore full gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.map((img) => (
              <Link
                key={img.id}
                to="/gallery"
                className="group relative rounded-2xl overflow-hidden gold-border-frame bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={img.image_url}
                    alt={img.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <span className="text-xs font-semibold text-gold-dark uppercase tracking-wider">
                    {img.category}
                  </span>
                  <h3 className="font-display text-base font-bold text-burgundy mt-0.5">
                    {img.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Event Packages */}
      <section className="py-14 sm:py-20 bg-cream/45 border-y border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold">
                Tailored Arrangements
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-burgundy mt-1">
                Event Packages
              </h2>
            </div>
            <Link
              to="/packages"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:text-gold-dark"
            >
              <span>See all packages</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials (Only rendered when verified/added by admin) */}
      {testimonials.length > 0 && (
        <section className="py-14 sm:py-20 bg-ivory">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <span className="text-xs uppercase tracking-[0.2em] text-gold-dark font-semibold">
                Family &amp; Client Words
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-burgundy mt-1">
                What Our Guests Say
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-6 gold-border-frame flex flex-col justify-between"
                >
                  <div>
                    <Quote className="w-7 h-7 text-gold mb-3" />
                    <p className="text-sm text-brown leading-relaxed">
                      {item.quote}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-gold/20">
                    <div className="font-display font-bold text-burgundy text-base">
                      {item.author_name}
                    </div>
                    {item.event_type && (
                      <div className="text-xs text-brown-muted">{item.event_type}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Booking Enquiry Call-to-Action & Contact */}
      <section className="py-14 sm:py-20 bg-burgundy text-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-gold">
            Planning a Wedding, Birthday, or Family Function?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-cream/90 max-w-2xl mx-auto">
            Share your preferred date, guest count, and catering or decoration needs.
            Our team will confirm availability and share a customized quotation.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/enquire"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gold text-burgundy font-bold text-base hover:bg-gold-light transition-colors"
            >
              Submit Booking Enquiry
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#25D366] text-white font-semibold text-base hover:bg-[#1ebe5d] transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={`tel:${settings.phone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-gold/60 text-cream font-semibold text-base hover:bg-burgundy-light transition-colors"
            >
              <Phone className="w-5 h-5 text-gold" />
              <span>Call {settings.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
