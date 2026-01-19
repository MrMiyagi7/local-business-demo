import styles from "./Services.module.css";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Service One",
    desc: "Short description of the service offered. Keep it simple and benefit-driven.",
    bullets: ["Fast response", "Fair pricing", "Quality workmanship"],
  },
  {
    title: "Service Two",
    desc: "Short description of the service offered. Mention the outcome for the client.",
    bullets: ["Professional team", "Clean work", "Guaranteed service"],
  },
  {
    title: "Service Three",
    desc: "Short description of the service offered. Ideal for common client requests.",
    bullets: ["Same-day support", "Reliable", "Trusted locally"],
  },
  {
    title: "Service Four",
    desc: "Short description of the service offered. Add 2–3 bullet points max.",
    bullets: ["Affordable", "Efficient", "Friendly service"],
  },
];

export default function Services() {
  return (
    <main>
      {/* Page hero */}
      <section className={styles.hero}>
        <div className="container">
          <h2 className={styles.title}>Our Services</h2>
          <p className={styles.subtitle}>
            Clear pricing, quality work, and fast response times. Get in touch
            for a quick quote.
          </p>

          <div className={styles.heroCtas}>
            <a className={styles.primaryBtn} href="#service-list">
              View Services
            </a>
            <Link to="/#contact" className={styles.secondaryBtn}>
              Get a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Services list */}
      <section className={styles.section} id="service-list">
        <div className="container">
          <div className={styles.grid}>
            {services.map((s) => (
              <article key={s.title} className={styles.card}>
                <h3 className={styles.cardTitle}>{s.title}</h3>
                <p className={styles.cardDesc}>{s.desc}</p>

                <ul className={styles.bullets}>
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <Link to="/#contact" className={styles.cardCta}>
                  Book / Request Quote →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Simple CTA strip */}
      <section className={styles.ctaStrip}>
        <div className={`container ${styles.ctaInner}`}>
          <div>
            <h4 className={styles.ctaTitle}>Need help today?</h4>
            <p className={styles.ctaText}>
              Send us a message and we’ll get back to you as soon as possible.
            </p>
          </div>

          <Link className={styles.ctaButton} to="/#contact">
            Get a Quote
          </Link>
        </div>
      </section>
    </main>
  );
}
