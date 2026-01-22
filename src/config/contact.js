export const CONTACT = {
  countryCode: "27",
  phoneDisplay: "0670603429",
  email: "freitas.miguel.miguel@gmail.com",
  businessHours: "Mon–Fri, 08:00–17:00",
  serviceArea: "Your City + Surrounding Areas",
};

export function getWhatsAppLink(message) {
  const digits = CONTACT.phoneDisplay.replace(/\D/g, "");
  const waDigits = digits.startsWith("0")
    ? `${CONTACT.countryCode}${digits.slice(1)}`
    : `${CONTACT.countryCode}${digits}`;

  const encoded = encodeURIComponent(message);
  return `https://api.whatsapp.com/send?phone=${waDigits}&text=${encoded}`;
}

export function getTelLink() {
  const digits = CONTACT.phoneDisplay.replace(/\D/g, "");
  const intl = digits.startsWith("0")
    ? `${CONTACT.countryCode}${digits.slice(1)}`
    : `${CONTACT.countryCode}${digits}`;
  return `tel:+${intl}`;
}
