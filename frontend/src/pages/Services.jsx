import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/client";
import { DEFAULT_SERVICES } from "../data/defaults";
import SEOHead from "../components/SEOHead";
import ServiceCard from "../components/ServiceCard";

export default function Services() {
  const [services, setServices] = useState(DEFAULT_SERVICES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await api.get("/services");
        if (Array.isArray(res.data) && res.data.length > 0) {
          setServices(res.data.filter((s) => s.is_active));
        }
      } catch {
        // Use default proposed service categories when API is unavailable
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  return (
    <div className="bg-ivory min-h-screen">
      <SEOHead
        title="Services & Event Facilities"
        description="Explore wedding hall, birthday party, catering, decoration, corporate meeting, and event support services at Annapurna Hall in Bihar."
        path="/services"
      />

      <section className="bg-burgundy text-cream py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">
            Event Capabilities
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mt-2">
            Our Services &amp; Facilities
          </h1>
          <p className="mt-4 text-sm sm:text-base text-cream/85 max-w-2xl mx-auto">
            From auspicious wedding ceremonies to corporate seminars, every arrangement can be customized and confirmed directly with our team.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-72 rounded-2xl bg-cream/60 animate-pulse border border-gold/20"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          )}

          <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-cream/60 border border-gold/40 text-center">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-burgundy">
              Need a Custom Arrangement?
            </h2>
            <p className="mt-2 text-sm text-brown-muted max-w-xl mx-auto">
              Specific facility availability (such as outdoor catering, DJ setup, or custom themes) is confirmed directly with the proprietor based on your event date.
            </p>
            <Link
              to="/enquire"
              className="mt-5 inline-block px-6 py-3 rounded-xl bg-burgundy text-cream font-semibold text-sm hover:bg-burgundy-light transition-colors"
            >
              Confirm Availability &amp; Enquire
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
