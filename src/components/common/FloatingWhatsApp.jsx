import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '@/config/company';
import { trackWhatsAppClick } from '@/utils/analytics';

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick('floating_desktop')}
      aria-label="Chat with Keralam Aircon on WhatsApp"
      className="fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full bg-brand-green px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-brand-green/95 focus:outline-none focus:ring-2 focus:ring-brand-green focus:ring-offset-2 md:flex"
    >
      <MessageCircle className="h-5 w-5" />
      <span>WhatsApp Us</span>
    </a>
  );
}
