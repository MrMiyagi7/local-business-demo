import styles from "./WhatsAppButton.module.css";

export default function WhatsAppButton() {
  // Replace with real number later (format: country code + number)
  const phone = "27720000000";
  const message = encodeURIComponent("Hi! I'd like to get a quote.");

  const href = `https://wa.me/${phone}?text=${message}`;

  return (
    <a
      className={styles.whatsapp}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >
      WhatsApp
    </a>
  );
}
