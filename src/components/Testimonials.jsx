import styles from "./Testimonials.module.css";

const testimonials = [
  { quote: "Quick response and great service.", name: "John • Local Client" },
  {
    quote: "Professional and affordable. Highly recommended.",
    name: "Ayesha • Homeowner",
  },
  { quote: "Sorted it out fast — no stress.", name: "Thabo • Small Business" },
];

export default function Testimonials() {
  return (
    <section className={styles.section} id="testimonials">
      <div className="container">
        <h3 className={styles.heading}>Testimonials</h3>

        <div className={styles.grid}>
          {testimonials.map((t) => (
            <figure key={t.name} className={styles.card}>
              <blockquote className={styles.quote}>
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className={styles.name}>{t.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
