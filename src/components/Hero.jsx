import styles from "./Hero.module.css";
import heroImg from "../assets/demo/hero.jpg";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.left}>
            <span className={styles.badge}>⭐ Trusted Local Service</span>

            <h2 className={styles.title}>
              Reliable Local Services{" "}
              <span className={styles.highlight}>Done Right</span>
            </h2>

            <p className={styles.subtitle}>
              Fast response times, fair pricing, and quality workmanship —
              serving your area with pride.
            </p>

            <div className={styles.ctaRow}>
              <a
                className={styles.primaryBtn}
                href="https://wa.me/27720000000?text=Hi!%20I’d%20like%20to%20get%20a%20quote."
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Us
              </a>
              <a className={styles.secondaryBtn} href="#services">
                View Services
              </a>
            </div>

            <div className={styles.trustRow}>
              <div className={styles.trustItem}>
                <span className={styles.trustTop}>⏱ Same-day support</span>
                <span className={styles.trustBottom}>When available</span>
              </div>
              <div className={styles.trustItem}>
                <span className={styles.trustTop}>✅ No surprises</span>
                <span className={styles.trustBottom}>Clear pricing</span>
              </div>
              <div className={styles.trustItem}>
                <span className={styles.trustTop}>📍 Local</span>
                <span className={styles.trustBottom}>Your area</span>
              </div>
            </div>
          </div>

          <div className={styles.right} aria-hidden="true">
            <div className={styles.mediaCard}>
              <div className={styles.mediaTop}>
                <span className={styles.mediaTag}>Available Today</span>
              </div>

              <div className={styles.mediaBody}>
                <img
                  className={styles.heroImg}
                  src={heroImg}
                  alt="Business at work"
                  loading="eager"
                />

                <div className={styles.mediaInfo}>
                  <p className={styles.mediaTitle}>
                    WhatsApp for a quick quote
                  </p>
                  <p className={styles.mediaText}>
                    Most messages answered within business hours.
                  </p>
                </div>

                <div className={styles.mediaActions}>
                  <span className={styles.actionPill}>💬 WhatsApp</span>
                  <span className={styles.actionPill}>☎ Call</span>
                  <span className={styles.actionPill}>📩 Email</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* subtle divider into next section */}
        <div className={styles.divider} />
      </div>
    </section>
  );
}
