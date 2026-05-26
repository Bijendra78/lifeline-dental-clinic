import { clinicPhoneHref, defaultWhatsAppUrl } from "@/lib/clinic";

export const metadata = {
  title: "Thank You | Lifeline Dental Clinic"
};

export default function ThankYouPage() {
  return (
    <main className="thank-you-page">
      <section className="thank-you-card" aria-labelledby="thank-you-title">
        <p className="eyebrow">Appointment inquiry</p>
        <h1 id="thank-you-title">Thank you for contacting Lifeline Dental Clinic.</h1>
        <p>
          Your WhatsApp message is ready. Please send it in WhatsApp to complete your appointment request. Our team will contact you shortly.
        </p>
        <div className="thank-you-actions">
          <a className="button button-whatsapp" href={defaultWhatsAppUrl} target="_blank" rel="noopener">
            Open WhatsApp
          </a>
          <a className="button button-outline" href={clinicPhoneHref}>
            Call Now
          </a>
          <a className="button button-outline" href="/">
            Back to Home
          </a>
        </div>
      </section>
    </main>
  );
}
