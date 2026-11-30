import { Link } from "react-router-dom";
import { Users, Check, Sparkles } from "lucide-react";

export default function PackageCard({ pkg }) {
  const servicesList = String(pkg.included_services || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-7 gold-border-frame flex flex-col justify-between hover:shadow-lg transition-shadow">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-burgundy text-gold text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Customizable</span>
          </span>
          {pkg.guest_capacity && (
            <span className="inline-flex items-center gap-1 text-xs text-brown-muted">
              <Users className="w-3.5 h-3.5 text-gold-dark" />
              <span>{pkg.guest_capacity}</span>
            </span>
          )}
        </div>

        <h3 className="font-display text-xl font-bold text-burgundy mb-2">
          {pkg.name}
        </h3>
        <p className="text-sm text-brown-muted leading-relaxed mb-4">
          {pkg.description}
        </p>

        <div className="p-3.5 rounded-xl bg-cream/60 border border-gold/30 mb-4">
          <div className="text-xs uppercase tracking-wider text-brown-muted font-semibold">
            Pricing
          </div>
          <div className="text-sm font-semibold text-burgundy mt-0.5">
            {pkg.starting_price || "Contact us for customized pricing"}
          </div>
        </div>

        {servicesList.length > 0 && (
          <ul className="space-y-2 mb-6">
            {servicesList.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-brown">
                <Check className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Link
        to={`/enquire?package=${encodeURIComponent(pkg.name)}`}
        className="w-full text-center px-5 py-3 rounded-xl bg-burgundy text-cream font-semibold text-sm hover:bg-burgundy-light border border-gold/40 transition-colors"
      >
        Get a Custom Quote
      </Link>
    </div>
  );
}
