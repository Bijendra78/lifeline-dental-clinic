import AppointmentForm from "@/components/AppointmentForm";
import logoSrc from "@/assets/lifeline-logo-cropped.png";
import { clinicPhoneDisplay, clinicPhoneHref, defaultWhatsAppUrl } from "@/lib/clinic";
import { faqItems, faqJsonLd, localBusinessJsonLd } from "@/lib/seo";

type IconType = "root" | "sparkle" | "kid" | "implant" | "braces" | "cleaning";

const reviewsUrl =
  "https://www.google.com/maps/place/Lifeline+Dental+%26+Cosmetic+Center/@28.617682,77.026524,17z/data=!4m8!3m7!1s0x390d0500274e047d:0x3f4e4eadd00ddefa!8m2!3d28.617682!4d77.026524!9m1!1b1!16s%2Fg%2F11x7wsvlvy?entry=ttu&g_ep=EgoyMDI2MDUyMC4wIKXMDSoASAFQAw%3D%3D";
const directionsUrl =
  "https://www.google.com/maps/place/Lifeline+Dental+%26+Cosmetic+Center/@28.6176866,77.0216531,17z/data=!3m1!4b1!4m6!3m5!1s0x390d0500274e047d:0x3f4e4eadd00ddefa!8m2!3d28.617682!4d77.026524!16s%2Fg%2F11x7wsvlvy?entry=ttu&g_ep=EgoyMDI2MDUyMC4wIKXMDSoASAFQAw%3D%3D";

function ServiceIcon({ type }: { type: IconType }) {
  const paths = {
    root: (
      <>
        <path d="M8.2 3.8c1.2-.5 2.1.2 3.8.2s2.6-.7 3.8-.2c2.4 1 2.9 4.2 1.7 6.8-.8 1.7-1.1 3.8-1.4 5.7-.3 2.4-1.1 4.4-2.4 4.4-1 0-1.1-1.3-1.7-3.5-.3-1-.6-1.6-1-1.6s-.7.6-1 1.6c-.6 2.2-.7 3.5-1.7 3.5-1.3 0-2.1-2-2.4-4.4-.3-1.9-.6-4-1.4-5.7C3.3 8 3.8 4.8 6.2 3.8Z" />
        <path d="M9.2 7.3h5.6M12 4v6.8" />
      </>
    ),
    sparkle: (
      <>
        <path d="M12 3l1.2 4.1L17 8.4l-3.8 1.4L12 14l-1.2-4.2L7 8.4l3.8-1.3L12 3Z" />
        <path d="M18.5 12l.7 2.3 2.3.7-2.3.8-.7 2.2-.8-2.2-2.2-.8 2.2-.7.8-2.3Z" />
      </>
    ),
    kid: (
      <>
        <circle cx="12" cy="11" r="7" />
        <path d="M9 10h.1M15 10h.1M8.8 14.2c1.8 1.5 4.6 1.5 6.4 0" />
      </>
    ),
    implant: (
      <>
        <path d="M8 4h8c.8 0 1.4.6 1.4 1.4v2.3c0 2.3-1.8 4.1-4.1 4.1h-2.6A4.1 4.1 0 0 1 6.6 7.7V5.4C6.6 4.6 7.2 4 8 4Z" />
        <path d="M12 11.8v8M9.7 14h4.6M10.2 16.5h3.6M10.8 19h2.4" />
      </>
    ),
    braces: (
      <>
        <path d="M5 8.2c4.5 2.1 9.5 2.1 14 0M5 15.8c4.5-2.1 9.5-2.1 14 0" />
        <rect x="6.2" y="7" width="3" height="3" rx=".6" />
        <rect x="14.8" y="7" width="3" height="3" rx=".6" />
        <rect x="8" y="14" width="3" height="3" rx=".6" />
        <rect x="13" y="14" width="3" height="3" rx=".6" />
      </>
    ),
    cleaning: (
      <>
        <path d="M6 5.5 4.6 4.1M9.8 4.4l.7-2M8.2 8.2 19 19" />
        <path d="m15.8 12.7 1.6-1.6c.8-.8 2.1-.8 2.9 0s.8 2.1 0 2.9l-1.6 1.6" />
      </>
    )
  };

  return (
    <svg viewBox="0 0 24 24" focusable="false">
      {paths[type]}
    </svg>
  );
}

export default function HomePage() {
  const localBusinessSchema = localBusinessJsonLd();
  const faqSchema = faqJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <a className="skip-link" href="#appointment">
        Skip to appointment form
      </a>

      <header className="site-header">
        <nav className="nav" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Lifeline Dental Clinic & Cosmetic Center home">
            <span className="brand-mark" aria-hidden="true">
              <img src={logoSrc.src} alt="" width="64" height="64" />
            </span>
            <span>
              <strong>Lifeline Dental & Cosmetic Center</strong>
              <small>Dwarka Mod, Delhi</small>
            </span>
          </a>
          <div className="nav-actions">
            <a href="#treatments">Treatments</a>
            <a href="#why">Why Us</a>
            <a href="#reviews">Reviews</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">Trusted dental & cosmetic care</p>
              <h1 id="hero-title">
                <span>Smiles That</span>
                <em>Glow Different!</em>
              </h1>
              <p>Modern care. Gentle hands. Real results. Your smile, our expertise.</p>
              <div className="hero-actions" aria-label="Appointment actions">
                <a className="button button-hero-primary" href={defaultWhatsAppUrl} target="_blank" rel="noopener">
                  WhatsApp Booking <span aria-hidden="true">↗</span>
                </a>
                <a className="button button-hero-book" href={clinicPhoneHref}>
                  Call Now
                </a>
                <a className="button button-hero-outline" href="#appointment">
                  Appointment Form
                </a>
              </div>
              <ul className="hero-features" aria-label="Clinic highlights">
                {([
                  ["Advanced", "Technology", "root"],
                  ["Pain-Free", "Treatment", "kid"],
                  ["Safe &", "Hygienic", "implant"],
                  ["Personalized", "Care", "sparkle"]
                ] as [string, string, IconType][]).map(([line1, line2, icon]) => (
                  <li key={line1}>
                    <ServiceIcon type={icon} />
                    <span>
                      {line1}
                      <br />
                      {line2}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="stats-band" aria-label="Trust indicators">
          <div>
            <strong>4.9+</strong>
            <span>Google rating</span>
          </div>
          <div>
            <strong>5,000+</strong>
            <span>Happy patients</span>
          </div>
          <div>
            <strong>10+ yrs</strong>
            <span>Clinical experience</span>
          </div>
          <div>
            <strong>ISO-grade</strong>
            <span>Sterilization process</span>
          </div>
        </section>

        <section className="section services" id="treatments" aria-labelledby="treatments-title">
          <div className="section-heading center">
            <p className="eyebrow">Our services</p>
            <h2 id="treatments-title">Featured Treatments</h2>
            <p>Comprehensive care for everyday needs and advanced procedures - explained clearly before any treatment.</p>
          </div>
          <div className="treatment-grid">
            {([
              ["Root Canal & Fillings", "Painless, tooth-saving treatment with modern anesthesia and precision tools.", "icon-root", "root"],
              ["Teeth Whitening", "Safe, effective whitening for weddings, interviews, and confidence.", "icon-whitening", "sparkle"],
              ["Kids Dentistry", "Gentle check-ups, fluoride, and habit guidance for growing smiles.", "icon-kids", "kid"],
              ["Dentures & Implants", "Comfortable solutions for missing teeth - tailored for seniors.", "icon-implant", "implant"],
              ["Braces & Aligners", "Metal, ceramic, and clear options with flexible payment plans.", "icon-braces", "braces"],
              ["Cleaning & Check-up", "Preventive care packages for the whole family - affordable and quick.", "icon-cleaning", "cleaning"]
            ] as [string, string, string, IconType][]).map(([title, body, iconClass, icon]) => (
              <article className="treatment-card" key={title}>
                <span className={`service-icon ${iconClass}`} aria-hidden="true">
                  <ServiceIcon type={icon} />
                </span>
                <h3>{title}</h3>
                <p>{body}</p>
                <a href="#appointment">Book consultation</a>
              </article>
            ))}
          </div>
        </section>

        <section className="section why" id="why" aria-labelledby="why-title">
          <div className="why-copy">
            <p className="eyebrow">Why Lifeline</p>
            <h2 id="why-title">Why Families in Dwarka Choose Us</h2>
            <p>We built our clinic for middle-class families who want honest advice, fair pricing, and doctors who listen.</p>
          </div>
          <div className="reason-list">
            {[
              ["Transparent pricing", "Written estimates before treatment. No surprise bills."],
              ["Painless approach", "Modern anesthesia and gentle techniques - especially for anxious patients."],
              ["Family-friendly hours", "Evening slots for working parents. Sunday morning for elders."],
              ["Hygiene you can see", "Autoclave sterilization, disposable kits, and clean operatories."],
              ["Easy booking", "WhatsApp, phone, or form - we confirm within 30 minutes."],
              ["Local & trusted", "Walking distance from Dwarka Mod. Parking nearby."]
            ].map(([title, body]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section before-after" aria-labelledby="before-after-title">
          <div className="section-heading center">
            <p className="eyebrow">Real results</p>
            <h2 id="before-after-title">Before & After Preview</h2>
            <p>Representative outcomes from whitening, alignment, and restorative cases at our clinic.</p>
          </div>
          <div className="case-grid">
            {["Teeth whitening - 2 sessions", "Composite filling & shaping", "Clear aligner smile correction"].map((caption) => (
              <figure className="case-card" key={caption}>
                <div className="case-image">
                  <span>Before</span>
                  <span>After</span>
                </div>
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="case-note">Individual results vary. Full gallery available at the clinic on request.</p>
        </section>

        <section className="section reviews" id="reviews" aria-labelledby="reviews-title">
          <div className="section-heading center">
            <p className="eyebrow">Patient stories</p>
            <h2 id="reviews-title">Google Reviews</h2>
            <p>Rated 4.9 out of 5 by families across Kakrola, Dwarka, and Palam.</p>
          </div>
          <div className="review-grid">
            {[
              ["Doctor explained everything in Hindi. My father's denture fitting was comfortable and reasonably priced.", "Rajesh K., Kakrola"],
              ["Took my 7-year-old for first cleaning. Staff was patient and the clinic is very clean.", "Priya M., Dwarka Sector 14"],
              ["Root canal was painless. They gave a written estimate upfront. Highly recommend for families.", "Amit S., Palam"]
            ].map(([quote, reviewer]) => (
              <figure key={reviewer}>
                <div aria-label="5 star rating">*****</div>
                <blockquote>&quot;{quote}&quot;</blockquote>
                <figcaption>- {reviewer}</figcaption>
              </figure>
            ))}
          </div>
          <a className="button button-outline review-button" href={reviewsUrl} target="_blank" rel="noopener">
            Read more on Google
          </a>
        </section>

        <section className="section faq" id="faq" aria-labelledby="faq-title">
          <div className="section-heading">
            <p className="eyebrow">Questions</p>
            <h2 id="faq-title">Frequently Asked Questions</h2>
            <p>Clear answers for parents, working professionals, and senior patients.</p>
          </div>
          <div className="faq-list">
            {faqItems.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="appointment-section" id="appointment" aria-labelledby="appointment-title">
          <div className="appointment-copy">
            <p className="eyebrow">Book today</p>
            <h2 id="appointment-title">Request an Appointment</h2>
            <p>Fill in your details and we will call or WhatsApp you to confirm your slot.</p>
            <div className="lead-buttons">
              <a className="button button-whatsapp" href={defaultWhatsAppUrl} target="_blank" rel="noopener">
                Prefer WhatsApp? Chat now
              </a>
              <a className="button button-secondary" href={clinicPhoneHref}>
                Or call {clinicPhoneDisplay}
              </a>
            </div>
            <aside className="clinic-note">
              <span>Open today: 10 AM - 8 PM</span>
              <strong>Your smile deserves expert care</strong>
              <ul>
                <li>Digital X-ray & sterilization</li>
                <li>10+ years combined experience</li>
                <li>Hindi & English consultation</li>
              </ul>
            </aside>
          </div>
          <AppointmentForm />
        </section>
      </main>

      <footer className="footer" id="contact" aria-labelledby="contact-title">
        <div className="footer-content">
          <div>
            <p className="eyebrow">Visit us</p>
            <h2 id="contact-title">Lifeline Dental & Cosmetic Center</h2>
            <p>
              B13, Nishat Park, Sector 15 Dwarka,
              <br />
              Kakrola, New Delhi, Delhi - 110078
            </p>
            <p>
              <a href={clinicPhoneHref}>{clinicPhoneDisplay}</a>
              <br />
              <a href="mailto:Lifelinedentalofficial@gmail.com">Lifelinedentalofficial@gmail.com</a>
            </p>
            <p>
              Mon-Sat: 10 AM - 8 PM
              <br />
              Sun: 10 AM - 2 PM
            </p>
            <a className="button button-outline light" href={directionsUrl} target="_blank" rel="noopener">
              Get directions
            </a>
          </div>
          <iframe
            title="Map showing Kakrola Dwarka Delhi"
            src="https://www.google.com/maps?q=Kakrola%20Dwarka%20Delhi&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <p className="copyright">
          Copyright {new Date().getFullYear()} Lifeline Dental & Cosmetic Center. Dental information on this website is not a substitute for diagnosis by a dentist.
        </p>
      </footer>

      <div className="mobile-cta" aria-label="Sticky mobile appointment actions">
        <a href={defaultWhatsAppUrl} target="_blank" rel="noopener">
          WhatsApp
        </a>
        <a href={clinicPhoneHref}>Call Now</a>
        <a href="#appointment">Book</a>
      </div>
    </>
  );
}
