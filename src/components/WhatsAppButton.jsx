import styles from './WhatsAppButton.module.css';

const WHATSAPP_URL =
  'https://wa.me/917348144937?text=Hi%20Zed%20Elevate%2C%20I%20want%20to%20claim%20my%20Free%20Social%20Media%20Audit.';

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Zed Elevate Digital on WhatsApp"
      className={styles.whatsappCta}
    >
      <img
        src="/whatsapp.png"
        alt="WhatsApp"
        className={styles.whatsappIcon}
      />
    </a>
  );
}
