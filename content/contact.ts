/**
 * Public contact channels.
 * Email is first. WhatsApp is second. There is no scheduler.
 */
export const contact = {
  email: "office.tahanlegal@gmail.com",
  /** Digits only, country code, no plus. */
  whatsapp: "972587706324",
  whatsappDisplay: "+972 58-770-6324",
} as const;

export function contactLinks() {
  return {
    email: contact.email,
    mailto: `mailto:${contact.email}`,
    whatsapp: contact.whatsapp,
    whatsappDisplay: contact.whatsappDisplay,
    whatsappHref: `https://wa.me/${contact.whatsapp}`,
  };
}
