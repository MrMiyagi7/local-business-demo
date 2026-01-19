import styles from "./About.module.css";
import { Link } from "react-router-dom";

import g1 from "../assets/demo/gallery-1.jpg";
import g2 from "../assets/demo/gallery-2.jpg";
import g3 from "../assets/demo/gallery-3.jpg";

export default function About() {
  return (
    <main>
      {/* Page Hero */}
      <section className={styles.hero}>
        <div className="container">
          <h2 className={styles.title}>About Us</h2>
          <p className={styles.subtitle}>
            We’re a local team focused on reliable service, honest pricing, and
            quality work you can trust.
          </p>

          <div className={styles.heroMeta}>
            <span>✅ Fast response</span>
            <span>✅ Trusted locally</span>
            <span>✅ Quality guaranteed</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className={styles.section}>
        <div className={`container ${styles.grid}`}>
          <article className={styles.card}>
            <h3 className={styles.heading}>Our Story</h3>
            <p className={styles.text}>
              We started with a simple goal: provide dependable service without
              the stress. Over time, we’ve helped customers across our community
              with solutions that are fast, affordable, and done right.
            </p>
            <p className={styles.text}>
              Whether it’s a small job or something more urgent, our approach
              stays the same — clear communication, fair pricing, and work we’re
              proud to put our name on.
            </p>
          </article>

          <aside className={styles.card}>
            <h3 className={styles.heading}>What We Stand For</h3>
            <ul className={styles.list}>
              <li>
                <strong>Reliability:</strong> We show up when we say we will.
              </li>
              <li>
                <strong>Quality:</strong> We use the right tools and do the job
                properly.
              </li>
              <li>
                <strong>Respect:</strong> Clean work, clear communication, and
                professional service.
              </li>
              <li>
                <strong>Value:</strong> Fair pricing with no surprises.
              </li>
            </ul>
          </aside>
        </div>
      </section>

      {/* OPTIONAL: Team / Photo Section */}
      {/* Comment out this entire section if not needed */}
      <section className={styles.teamSection}>
        <div className="container">
          <div className={styles.teamHeader}>
            <h3 className={styles.heading}>Meet the Team</h3>
            <p className={styles.muted}>
              Friendly, professional, and ready to help. We treat your space
              with respect and do the job properly.
            </p>
          </div>

          <div className={styles.teamGrid}>
            <div className={styles.gallery} aria-label="Business photo gallery">
              <img
                className={styles.galleryImg}
                src={g1}
                alt="Team at work"
                loading="lazy"
              />
              <img
                className={styles.galleryImg}
                src={g2}
                alt="Work in progress"
                loading="lazy"
              />
              <img
                className={styles.galleryImg}
                src={g3}
                alt="Completed work example"
                loading="lazy"
              />
            </div>

            <div className={styles.teamCard}>
              <h4 className={styles.teamTitle}>Why customers choose us</h4>
              <ul className={styles.teamList}>
                <li>Local team with real experience</li>
                <li>Clear communication and honest advice</li>
                <li>Clean workmanship and attention to detail</li>
                <li>Fast response times when you need help</li>
              </ul>

              <Link to="/#contact" className={styles.teamCta}>
                WhatsApp Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / Stats */}
      <section className={styles.stats}>
        <div className={`container ${styles.statsGrid}`}>
          <div className={styles.statCard}>
            <p className={styles.statNumber}>10+</p>
            <p className={styles.statLabel}>Years Experience</p>
          </div>
          <div className={styles.statCard}>
            <p className={styles.statNumber}>500+</p>
            <p className={styles.statLabel}>Jobs Completed</p>
          </div>
          <div className={styles.statCard}>
            <p className={styles.statNumber}>4.8★</p>
            <p className={styles.statLabel}>Average Rating</p>
          </div>
        </div>
      </section>

      {/* OPTIONAL: Video Section */}
      {/* Comment out this entire section if not needed */}
      <section className={styles.videoSection}>
        <div className="container">
          <div className={styles.videoHeader}>
            <h3 className={styles.heading}>Watch: How We Work</h3>
            <p className={styles.muted}>
              A quick look at our process and the care we take on every job.
            </p>
          </div>

          <div className={styles.videoWrap}>
            {/* Replace src with a real embed link when available */}
            <iframe
              className={styles.iframe}
              src="https://www.youtube.com/embed/By1H64bWIzo?si=BpRrRJIdbiAmKHrD"
              title="Business video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className={styles.ctaStrip}>
        <div className={`container ${styles.ctaInner}`}>
          <div>
            <h4 className={styles.ctaTitle}>Want to chat?</h4>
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
