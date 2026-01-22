import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.block}>
          <h4 className={styles.brand}>Local Business</h4>
          <p className={styles.muted}>
            Professional services with fast response times and quality work you
            can trust.
          </p>
        </div>

        <div className={styles.block}>
          <h5 className={styles.heading}>Quick Links</h5>
          <ul className={styles.list}>
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#testimonials">Testimonials</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        <div className={styles.block}>
          <h5 className={styles.heading}>Contact</h5>
          <ul className={styles.list}>
            <li>
              <a href="tel:+27670603429">+27 67 060 3429</a>
            </li>
            <li>
              <a href="mailto:hello@business.co.za">hello@business.co.za</a>
            </li>
            <li>
              <span className={styles.muted}>Your City, South Africa</span>
            </li>
          </ul>

          <div className={styles.socialRow}>
            <a href="#" aria-label="Facebook" className={styles.social}>
              Fb
            </a>
            <a href="#" aria-label="Instagram" className={styles.social}>
              Ig
            </a>
            <a href="#" aria-label="LinkedIn" className={styles.social}>
              In
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <p className={styles.copy}>
            © {year} Local Business. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
