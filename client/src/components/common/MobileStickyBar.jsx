import { Phone, MessageCircle } from 'lucide-react';
import { COMPANY_CONFIG, getWhatsAppUrl } from '@/config/company';
import { trackPhoneClick, trackWhatsAppClick } from '@/utils/analytics';

export default function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-2.5 shadow-[0_-4px_20px_rgba(7,59,112,0.12)] backdrop-blur-md md:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={COMPANY_CONFIG.contact.phoneHref}
          onClick={() => trackPhoneClick('mobile_sticky_bar')}
          className="flex items-center justify-center gap-2 rounded-xl bg-brand-navy py-3 text-sm font-bold text-white shadow-sm active:scale-95"
        >
          <Phone className="h-4 w-4 text-brand-sky" />
          <span>Call Now</span>
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick('mobile_sticky_bar')}
          className="flex items-center justify-center gap-2 rounded-xl bg-brand-green py-3 text-sm font-bold text-white shadow-sm active:scale-95"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
