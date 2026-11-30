/**
 * Build a WhatsApp click-to-chat URL using international format (91 + 10-digit number, no + or leading 0).
 */
export function formatWhatsAppNumber(phone) {
  const digits = String(phone || "7631282611").replace(/\D/g, "");
  if (digits.startsWith("91") && digits.length === 12) {
    return digits;
  }
  const tenDigits = digits.slice(-10);
  return `91${tenDigits}`;
}

export function buildWhatsAppUrl(phone, message) {
  const number = formatWhatsAppNumber(phone);
  const text = encodeURIComponent(
    message ||
      "Namaste Annapurna Hall, I would like to enquire about booking your venue for an event."
  );
  return `https://wa.me/${number}?text=${text}`;
}

export function buildEnquiryWhatsAppMessage(enquiry) {
  const lines = [
    "Namaste Annapurna Hall, I have submitted a booking enquiry:",
    `Name: ${enquiry.customer_name}`,
    `Phone: ${enquiry.phone}`,
    `Event Type: ${enquiry.event_type}`,
    `Preferred Date: ${enquiry.event_date}`,
    `Estimated Guests: ${enquiry.guest_count}`
  ];

  if (enquiry.preferred_services) {
    lines.push(`Preferred Services: ${enquiry.preferred_services}`);
  }
  if (enquiry.catering_required) {
    lines.push("Catering Required: Yes");
  }
  if (enquiry.decoration_required) {
    lines.push("Decoration Required: Yes");
  }
  if (enquiry.message) {
    lines.push(`Message: ${enquiry.message}`);
  }

  return lines.join("\n");
}
