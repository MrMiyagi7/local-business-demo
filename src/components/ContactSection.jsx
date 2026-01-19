import styles from "./ContactSection.module.css";
import { CONTACT, getWhatsAppLink, getTelLink } from "../config/contact";

export default function ContactSection() {
  const waMessage =
    "Hi! I'd like to request a quote. My name is _____. I'm based in _____. I need help with _____.";

  const waLink = getWhatsAppLink(waMessage);
  const telLink = getTelLink();
  const mailLink = `mailto:${CONTACT.email}?subject=Quote Request`;

  return (
    <section className={styles.section} id="contact">
      <div className="container">
        <div className={styles.header}>
          <h3 className={styles.title}>Contact</h3>
          <p className={styles.subtitle}>
            WhatsApp is the fastest way to reach us. We’ll respond as soon as
            possible during business hours.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Primary WhatsApp card */}
          <article className={styles.primaryCard}>
            <h4 className={styles.cardTitle}>Message us on WhatsApp</h4>
            <p className={styles.cardText}>
              Tap below to start a chat with a pre-filled message — you can edit
              it before sending.
            </p>

            <a
              className={styles.whatsappBtn}
              href={waLink}
              target="_blank"
              rel="noreferrer"
            >
              💬 WhatsApp Us
            </a>

            {/* Optional checklist (collapsed by default) */}
            <details className={styles.checklist}>
              <summary className={styles.checklistSummary}>
                What to include for a faster quote
              </summary>

              <ul className={styles.checklistItems}>
                <li>Your name</li>
                <li>Your suburb or area</li>
                <li>What you need help with</li>
                <li>How urgent it is</li>
                <li>Photos or videos (if relevant)</li>
              </ul>

              <p className={styles.checklistNote}>
                You can edit the WhatsApp message before sending.
              </p>
            </details>

            <div className={styles.quickInfo}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Business Hours</span>
                <span className={styles.infoValue}>
                  {CONTACT.businessHours}
                </span>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Service Area</span>
                <span className={styles.infoValue}>{CONTACT.serviceArea}</span>
              </div>
            </div>
          </article>

          {/* Secondary contact options */}
          <aside className={styles.secondaryCard}>
            <h4 className={styles.cardTitle}>Other ways to reach us</h4>

            <div className={styles.contactList}>
              <a className={styles.contactLink} href={telLink}>
                <span className={styles.icon} aria-hidden="true">
                  ☎
                </span>
                <span>
                  <span className={styles.contactTop}>Call</span>
                  <span className={styles.contactBottom}>
                    {CONTACT.phoneDisplay}
                  </span>
                </span>
              </a>

              <a className={styles.contactLink} href={mailLink}>
                <span className={styles.icon} aria-hidden="true">
                  📩
                </span>
                <span>
                  <span className={styles.contactTop}>Email</span>
                  <span className={styles.contactBottom}>{CONTACT.email}</span>
                </span>
              </a>
            </div>

            <div className={styles.tipBox}>
              <p className={styles.tipTitle}>Tip for faster quotes</p>
              <ul className={styles.tips}>
                <li>Send a photo or short video if relevant</li>
                <li>Include your suburb or area</li>
                <li>Let us know your availability</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
