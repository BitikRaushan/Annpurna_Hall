import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, MessageCircle, AlertCircle, Send } from "lucide-react";
import api from "../api/client";
import { EVENT_TYPES } from "../data/defaults";
import { useSettings } from "../context/SettingsContext";
import {
  buildWhatsAppUrl,
  buildEnquiryWhatsAppMessage
} from "../utils/whatsapp";
import SEOHead from "../components/SEOHead";

export default function BookingEnquiry() {
  const [searchParams] = useSearchParams();
  const { settings } = useSettings();

  const initialPackage = searchParams.get("package") || "";
  const initialService = searchParams.get("service") || "";

  const [form, setForm] = useState({
    customer_name: "",
    phone: "",
    event_type: EVENT_TYPES[0],
    event_date: "",
    guest_count: "",
    preferred_services: initialPackage || initialService || "",
    catering_required: true,
    decoration_required: true,
    message: ""
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const cleanPhone = form.phone.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!form.event_date) {
      setError("Please select your preferred event date.");
      return;
    }

    if (!form.guest_count || Number(form.guest_count) <= 0) {
      setError("Please enter an estimated number of guests.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...form,
        phone: cleanPhone.slice(-10),
        guest_count: Number(form.guest_count)
      };
      const res = await api.post("/enquiries", payload);
      setSubmittedEnquiry(res.data || payload);
    } catch (err) {
      const detail =
        err?.response?.data?.detail ||
        "We could not submit your enquiry right now. Please try again or contact us on WhatsApp.";
      setError(typeof detail === "string" ? detail : "Validation error. Please check your details.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappFollowUpHref = submittedEnquiry
    ? buildWhatsAppUrl(
        settings.whatsapp_number,
        buildEnquiryWhatsAppMessage(submittedEnquiry)
      )
    : buildWhatsAppUrl(settings.whatsapp_number);

  return (
    <div className="bg-ivory min-h-screen">
      <SEOHead
        title="Booking Enquiry"
        description="Submit a booking enquiry for Annapurna Hall on Patna–Daniyawan–Samsera Road, Bihar. Check date availability and request a custom quotation."
        path="/enquire"
      />

      <section className="bg-burgundy text-cream py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">
            Date &amp; Quotation Request
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold mt-2">
            Book Your Event Enquiry
          </h1>
          <p className="mt-3 text-sm sm:text-base text-cream/85 max-w-2xl mx-auto">
            Submitting this form registers your enquiry. Date availability and final pricing are confirmed directly by our team.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {submittedEnquiry ? (
            <div className="bg-white rounded-2xl p-8 gold-border-frame text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-green-100 text-green-700 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-burgundy">
                Enquiry Received!
              </h2>
              <p className="mt-3 text-sm sm:text-base text-brown-muted max-w-lg mx-auto">
                Thank you, <span className="font-semibold text-brown">{submittedEnquiry.customer_name}</span>. Your enquiry for{" "}
                <span className="font-semibold text-brown">{submittedEnquiry.event_type}</span> on{" "}
                <span className="font-semibold text-brown">{submittedEnquiry.event_date}</span> has been recorded. Our team will contact you at{" "}
                <span className="font-semibold text-brown">{submittedEnquiry.phone}</span> to confirm availability.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={whatsappFollowUpHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-semibold text-sm hover:bg-[#1ebe5d] transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Send Details on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedEnquiry(null);
                    setForm((prev) => ({
                      ...prev,
                      customer_name: "",
                      phone: "",
                      event_date: "",
                      guest_count: "",
                      message: ""
                    }));
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-burgundy/30 text-burgundy font-semibold text-sm hover:bg-cream/50 transition-colors"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-6 sm:p-10 gold-border-frame space-y-6"
            >
              {error && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-burgundy mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="customer_name"
                    required
                    value={form.customer_name}
                    onChange={handleChange}
                    placeholder="e.g., Rajesh Kumar"
                    className="w-full px-4 py-2.5 rounded-xl border border-gold/40 bg-ivory focus:outline-none focus:ring-2 focus:ring-gold text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-burgundy mb-1.5">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    className="w-full px-4 py-2.5 rounded-xl border border-gold/40 bg-ivory focus:outline-none focus:ring-2 focus:ring-gold text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-burgundy mb-1.5">
                    Event Type *
                  </label>
                  <select
                    name="event_type"
                    value={form.event_type}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gold/40 bg-ivory focus:outline-none focus:ring-2 focus:ring-gold text-sm"
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-burgundy mb-1.5">
                    Preferred Event Date *
                  </label>
                  <input
                    type="date"
                    name="event_date"
                    required
                    min={new Date().toISOString().split("T")[0]}
                    value={form.event_date}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gold/40 bg-ivory focus:outline-none focus:ring-2 focus:ring-gold text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-burgundy mb-1.5">
                    Estimated Number of Guests *
                  </label>
                  <input
                    type="number"
                    name="guest_count"
                    required
                    min="10"
                    value={form.guest_count}
                    onChange={handleChange}
                    placeholder="e.g., 250"
                    className="w-full px-4 py-2.5 rounded-xl border border-gold/40 bg-ivory focus:outline-none focus:ring-2 focus:ring-gold text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-burgundy mb-1.5">
                    Preferred Package / Services
                  </label>
                  <input
                    type="text"
                    name="preferred_services"
                    value={form.preferred_services}
                    onChange={handleChange}
                    placeholder="e.g., Stage decor, DJ, buffet"
                    className="w-full px-4 py-2.5 rounded-xl border border-gold/40 bg-ivory focus:outline-none focus:ring-2 focus:ring-gold text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <label className="flex items-center gap-3 p-3.5 rounded-xl border border-gold/30 bg-cream/35 cursor-pointer">
                  <input
                    type="checkbox"
                    name="catering_required"
                    checked={form.catering_required}
                    onChange={handleChange}
                    className="w-4 h-4 accent-burgundy"
                  />
                  <span className="text-sm font-medium text-brown">
                    Catering Requirement (Vegetarian)
                  </span>
                </label>

                <label className="flex items-center gap-3 p-3.5 rounded-xl border border-gold/30 bg-cream/35 cursor-pointer">
                  <input
                    type="checkbox"
                    name="decoration_required"
                    checked={form.decoration_required}
                    onChange={handleChange}
                    className="w-4 h-4 accent-burgundy"
                  />
                  <span className="text-sm font-medium text-brown">
                    Decoration Requirement (Stage / Theme)
                  </span>
                </label>
              </div>

              <div>
                <label className="block text-sm font-semibold text-burgundy mb-1.5">
                  Additional Message or Questions
                </label>
                <textarea
                  name="message"
                  rows="3"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share any timing preferences, menu ideas, or special requests..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gold/40 bg-ivory focus:outline-none focus:ring-2 focus:ring-gold text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-burgundy text-cream font-semibold text-base hover:bg-burgundy-light border border-gold/40 transition-colors disabled:opacity-60"
              >
                <Send className="w-4 h-4 text-gold" />
                <span>{submitting ? "Submitting Enquiry..." : "Submit Booking Enquiry"}</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
