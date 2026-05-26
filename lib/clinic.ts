export const clinicPhoneDisplay = "+91 8178438769";
export const clinicPhoneHref = "tel:+918178438769";
export const clinicWhatsAppNumber = "918178438769";

export function createWhatsAppUrl(message: string) {
  return `https://wa.me/${clinicWhatsAppNumber}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsAppMessage = `Hello Lifeline Dental Clinic,

I would like to book an appointment.

Please contact me.`;

export const defaultWhatsAppUrl = createWhatsAppUrl(defaultWhatsAppMessage);
