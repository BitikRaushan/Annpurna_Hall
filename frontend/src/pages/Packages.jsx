import { useEffect, useState } from "react";
import api from "../api/client";
import { DEFAULT_PACKAGES } from "../data/defaults";
import SEOHead from "../components/SEOHead";
import PackageCard from "../components/PackageCard";

export default function Packages() {
  const [packages, setPackages] = useState(DEFAULT_PACKAGES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await api.get("/packages");
        if (Array.isArray(res.data) && res.data.length > 0) {
          setPackages(res.data.filter((p) => p.is_active));
        }
      } catch {
        // Fallback to default packages
      } finally {
        setLoading(false);
      }
    };
    fetchPackages();
  }, []);

  return (
    <div className="bg-ivory min-h-screen">
      <SEOHead
        title="Event Packages & Quotations"
        description="Explore customizable wedding, birthday party, anniversary, corporate meeting, catering, and decoration packages at Annapurna Hall."
        path="/packages"
      />

      <section className="bg-burgundy text-cream py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">
            Flexible Options
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mt-2">
            Event Packages
          </h1>
          <p className="mt-4 text-sm sm:text-base text-cream/85 max-w-2xl mx-auto">
            Every celebration has unique requirements. Choose a starting package below and request a custom quotation tailored to your guest count and preferences.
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
                  className="h-80 rounded-2xl bg-cream/60 animate-pulse border border-gold/20"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {packages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
