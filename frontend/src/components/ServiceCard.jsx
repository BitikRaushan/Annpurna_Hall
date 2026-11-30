import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function ServiceCard({ service }) {
  const items = Array.isArray(service.items)
    ? service.items
    : String(service.items || "")
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-7 gold-border-frame flex flex-col justify-between hover:border-gold transition-all duration-200">
      <div>
        <span className="inline-block px-3 py-1 rounded-full bg-cream text-burgundy text-xs font-semibold tracking-wide mb-3">
          {service.category}
        </span>
        <h3 className="font-display text-xl font-bold text-burgundy mb-2">
          {service.title}
        </h3>
        <p className="text-sm text-brown-muted leading-relaxed mb-4">
          {service.description}
        </p>

        {items.length > 0 && (
          <ul className="space-y-2 mb-6">
            {items.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-brown">
                <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <Link
        to={`/enquire?service=${encodeURIComponent(service.title)}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:text-gold-dark transition-colors mt-2"
      >
        <span>Enquire about this service</span>
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
