import { WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "@/lib/leadConfig";
import styles from "./WhatsAppButton.module.scss";

// Floating WhatsApp button, bottom-right on every page. Hidden until a number is set.
export default function WhatsAppButton() {
  if (!WHATSAPP_NUMBER) return null;
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  return (
    <a
      href={href}
      className={styles.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Crown Security Agencies on WhatsApp"
    >
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" focusable="false">
        <path
          fill="currentColor"
          d="M16.04 3C9.4 3 4 8.36 4 14.96c0 2.1.56 4.16 1.62 5.97L4 29l8.3-1.58a12.1 12.1 0 0 0 3.74.59h.01c6.63 0 12.03-5.36 12.03-11.96C28.08 8.4 22.68 3 16.04 3Zm0 21.98h-.01a10 10 0 0 1-3.35-.58l-.24-.09-4.93.94.97-4.66-.16-.25a9.83 9.83 0 0 1-1.55-5.38c0-5.48 4.49-9.94 10.02-9.94 2.68 0 5.2 1.04 7.09 2.92a9.84 9.84 0 0 1 2.93 7.03c0 5.48-4.5 9.94-10.02 9.94Zm5.49-7.44c-.3-.15-1.78-.87-2.06-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.96 1.17-.18.2-.35.22-.65.08-.3-.15-1.27-.47-2.42-1.49-.9-.79-1.5-1.77-1.68-2.07-.18-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.58c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.09 4.48.71.31 1.27.49 1.7.63.72.22 1.37.19 1.88.12.58-.09 1.78-.72 2.03-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z"
        />
      </svg>
    </a>
  );
}
