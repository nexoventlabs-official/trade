import { waUrl } from '../constants';
import { WhatsAppIcon } from './Icons';

export default function WhatsAppFab() {
  return (
    <a
      className="fab"
      href={waUrl('Hi Zorvexa! I have a doubt.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Have a doubt? Chat on WhatsApp"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
