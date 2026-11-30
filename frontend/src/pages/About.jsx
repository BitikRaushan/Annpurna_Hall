import { Link } from "react-router-dom";
import { MapPin, User, Phone, ShieldCheck, HeartHandshake, Sparkles } from "lucide-react";
import { useSettings } from "../context/SettingsContext";
import SEOHead from "../components/SEOHead";

export default function About() {
  const { settings } = useSettings();

  return (
    <div className="bg-ivory">
      <SEOHead
        title="About Annapurna Hall"
        description="Learn about Annapurna Hall (अन्नपूर्णा हॉल) on Patna–Daniyawan–Samsera Road, Bihar — led by proprietor Ajay Kumar for weddings, family celebrations, and events."
        path="/about"
      />

      <section className="bg-burgundy text-cream py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">
            Our Story &amp; Hospitality
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mt-2">
            About {settings.business_name} ({settings.business_name_hindi})
          </h1>
          <p className="mt-4 text-sm sm:text-base text-cream/85 leading-relaxed">
            {settings.about_intro}
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="rounded-2xl overflow-hidden gold-border-frame bg-white">
            <img
              src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80"
              alt="Traditional Indian celebration decor at Annapurna Hall"
              className="w-full h-80 sm:h-96 object-cover"
            />
          </div>

          <div className="space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-burgundy">
              A Trusted Local Venue on Patna–Daniyawan–Samsera Road
            </h2>
            <p className="text-brown-muted leading-relaxed">
              Every family celebration deserves a welcoming space where traditions are honored and guests feel genuinely cared for. Whether you are planning a grand wedding ceremony, an intimate birthday gathering, or a formal community meeting, our team works closely with you to tailor the hall, decor, and dining arrangements to your needs.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white gold-border-frame">
                <div className="flex items-center gap-2 text-burgundy font-semibold text-sm">
                  <User className="w-4 h-4 text-gold-dark" />
                  <span>Proprietor</span>
                </div>
                <p className="text-sm text-brown mt-1">{settings.proprietor_name}</p>
              </div>

              <div className="p-4 rounded-xl bg-white gold-border-frame">
                <div className="flex items-center gap-2 text-burgundy font-semibold text-sm">
                  <Phone className="w-4 h-4 text-gold-dark" />
                  <span>Direct Contact</span>
                </div>
                <p className="text-sm text-brown mt-1">{settings.phone}</p>
              </div>

              <div className="p-4 rounded-xl bg-white gold-border-frame sm:col-span-2">
                <div className="flex items-center gap-2 text-burgundy font-semibold text-sm">
                  <MapPin className="w-4 h-4 text-gold-dark" />
                  <span>Location</span>
                </div>
                <p className="text-sm text-brown mt-1">{settings.address}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {[
                { icon: HeartHandshake, label: "Personal Attention" },
                { icon: Sparkles, label: "Custom Arrangements" },
                { icon: ShieldCheck, label: "Transparent Quotes" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm font-medium text-burgundy">
                  <item.icon className="w-4 h-4 text-gold-dark shrink-0" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                to="/enquire"
                className="inline-block px-6 py-3 rounded-xl bg-burgundy text-cream font-semibold text-sm hover:bg-burgundy-light border border-gold/40 transition-colors"
              >
                Plan Your Event With Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
