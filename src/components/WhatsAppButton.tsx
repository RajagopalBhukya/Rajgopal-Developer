import { whatsapp } from "../data/contact";
export default function WhatsAppButton() {
  return (
    <a
      className="wa-float"
      aria-label="Chat with Rajagopal on WhatsApp"
      title="Chat on WhatsApp"
      href={whatsapp}
      target="_blank"
      rel="noopener noreferrer"
    >
      <img width="27" height="27" src="/icons/whatsapp.svg" alt="" />
    </a>
  );
}
