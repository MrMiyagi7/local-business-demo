import styles from "./ServicesPreview.module.css";

const services = [
  { title: "Service One", desc: "Short description of the service offered." },
  { title: "Service Two", desc: "Short description of the service offered." },
  { title: "Service Three", desc: "Short description of the service offered." },
  { title: "Service Four", desc: "Short description of the service offered." },
];

export default function ServicesPreview() {
  return (
    <section className={styles.section} id="services">
      <div className="container">
        <div className={styles.headerRow}>
          <h3 className={styles.heading}>Services</h3>
          <a className={styles.link} href="/services">
            See all →
          </a>
        </div>

        <div className={styles.grid}>
          {services.map((s) => (
            <article key={s.title} className={styles.card}>
              <h4 className={styles.cardTitle}>{s.title}</h4>
              <p className={styles.cardDesc}>{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
