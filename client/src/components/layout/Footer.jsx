import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, MessageCircle, CheckCircle2, AlertCircle, Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { COMPANY_CONFIG, getWhatsAppUrl } from '@/config/company';
import { submitEnquiry, sanitizeText } from '@/services/enquiryService';
import { trackPhoneClick, trackWhatsAppClick, trackEmailClick } from '@/utils/analytics';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subStatus, setSubStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubscribe(e) {
    e.preventDefault();
    const cleanEmail = sanitizeText(email).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setSubStatus({ ok: false, message: 'Please enter a valid email address.' });
      return;
    }
    setSubmitting(true);
    const res = await submitEnquiry({
      table: 'newsletter_subscribers',
      record: { email: cleanEmail },
      emailSubject: 'New Newsletter Subscription',
      emailFields: { subscriber_email: cleanEmail },
    });
    setSubmitting(false);
    if (res.ok) {
      setSubStatus({ ok: true, message: 'Subscribed to Keralam Aircon updates.' });
      setEmail('');
    } else {
      setSubStatus({ ok: false, message: res.error || 'Could not subscribe right now.' });
    }
  }

  return (
    <footer className="border-t border-slate-200 bg-brand-navy text-slate-200">
      <div className="container-corporate py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Company Overview */}
          <div className="lg:col-span-2">
            <div className="inline-block rounded-xl bg-white p-3 shadow-sm">
              <img
                src={COMPANY_CONFIG.logo.src}
                alt={COMPANY_CONFIG.logo.alt}
                className="h-16 w-auto object-contain"
              />
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              <strong className="text-white">{COMPANY_CONFIG.name}</strong> delivers complete HVAC
              engineering, multi-brand air conditioning products, robotic duct inspection,
              industrial duct cleaning, and preventive maintenance services across India.
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-brand-sky">
              {COMPANY_CONFIG.tagline}
            </p>

            {/* Newsletter */}
            <form onSubmit={handleSubscribe} className="mt-6 max-w-sm">
              <label htmlFor="footer-newsletter" className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                HVAC &amp; IAQ Updates
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your business email"
                  className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-brand-sky focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="shrink-0 rounded-lg bg-brand-sky px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-blue disabled:opacity-60"
                >
                  {submitting ? '...' : 'Join'}
                </button>
              </div>
              {subStatus && (
                <p className={`mt-2 flex items-center gap-1.5 text-xs ${subStatus.ok ? 'text-green-300' : 'text-amber-300'}`}>
                  {subStatus.ok ? <CheckCircle2 className="h-3.5 w-3.5" /> : <AlertCircle className="h-3.5 w-3.5" />}
                  <span>{subStatus.message}</span>
                </p>
              )}
            </form>
          </div>

          {/* HVAC Solutions & Products */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">HVAC Solutions</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li><Link to="/hvac-solutions/vrf-vrv-systems/" className="hover:text-brand-sky">VRF / VRV Systems</Link></li>
              <li><Link to="/hvac-solutions/central-air-conditioning/" className="hover:text-brand-sky">Central Air Conditioning</Link></li>
              <li><Link to="/hvac-solutions/commercial-air-conditioning/" className="hover:text-brand-sky">Commercial Air Conditioning</Link></li>
              <li><Link to="/hvac-solutions/residential-air-conditioning/" className="hover:text-brand-sky">Residential Air Conditioning</Link></li>
              <li><Link to="/hvac-solutions/chiller-systems/" className="hover:text-brand-sky">Chiller Systems</Link></li>
              <li><Link to="/hvac-solutions/ahu-fcu-solutions/" className="hover:text-brand-sky">AHU &amp; FCU Solutions</Link></li>
              <li><Link to="/products/" className="hover:text-brand-sky">HVAC Products Catalogue</Link></li>
            </ul>
          </div>

          {/* Industrial Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Industrial Services</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li><Link to="/services/robotic-duct-cleaning/" className="hover:text-brand-sky">Robotic Duct Cleaning</Link></li>
              <li><Link to="/services/manual-duct-cleaning/" className="hover:text-brand-sky">Manual Duct Cleaning</Link></li>
              <li><Link to="/services/kitchen-exhaust-cleaning/" className="hover:text-brand-sky">Kitchen Exhaust Cleaning</Link></li>
              <li><Link to="/services/pipeline-cleaning/" className="hover:text-brand-sky">Pipeline Cleaning</Link></li>
              <li><Link to="/services/chilled-water-system-cleaning/" className="hover:text-brand-sky">Chilled Water Cleaning</Link></li>
              <li><Link to="/services/ahu-cleaning/" className="hover:text-brand-sky">AHU Cleaning &amp; Disinfection</Link></li>
              <li><Link to="/services/dg-stack-cleaning/" className="hover:text-brand-sky">DG Stack Cleaning</Link></li>
              <li><Link to="/services/indoor-air-quality-testing/" className="hover:text-brand-sky">IAQ Testing</Link></li>
            </ul>
          </div>

          {/* Quick Links & Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Company &amp; Contact</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li><Link to="/about/" className="hover:text-brand-sky">About Us</Link></li>
              <li><Link to="/industries/" className="hover:text-brand-sky">Industries We Serve</Link></li>
              <li><Link to="/projects/" className="hover:text-brand-sky">Projects</Link></li>
              <li><Link to="/blog/" className="hover:text-brand-sky">Knowledge Centre</Link></li>
              <li><Link to="/request-a-quote/" className="hover:text-brand-sky">Request a Quote</Link></li>
            </ul>

            <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-sm text-slate-300">
              <a href={COMPANY_CONFIG.contact.phoneHref} onClick={() => trackPhoneClick('footer')} className="flex items-center gap-2 hover:text-brand-sky">
                <Phone className="h-4 w-4 shrink-0 text-brand-sky" />
                <span>{COMPANY_CONFIG.contact.phoneDisplay}</span>
              </a>
              <a href={`mailto:${COMPANY_CONFIG.contact.email}`} onClick={() => trackEmailClick('footer')} className="flex items-center gap-2 hover:text-brand-sky">
                <Mail className="h-4 w-4 shrink-0 text-brand-sky" />
                <span>{COMPANY_CONFIG.contact.email}</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-sky" />
                <span>{COMPANY_CONFIG.contact.headOffice.address}</span>
              </div>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('footer')}
                className="inline-flex items-center gap-2 rounded-lg bg-brand-green px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-brand-green/90"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Support</span>
              </a>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <a
                  href={COMPANY_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="rounded-lg bg-white/10 p-2 text-slate-200 transition hover:bg-brand-sky hover:text-white"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href={COMPANY_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="rounded-lg bg-white/10 p-2 text-slate-200 transition hover:bg-brand-sky hover:text-white"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={COMPANY_CONFIG.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-lg bg-white/10 p-2 text-slate-200 transition hover:bg-brand-sky hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={COMPANY_CONFIG.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="rounded-lg bg-white/10 p-2 text-slate-200 transition hover:bg-brand-sky hover:text-white"
                >
                  <Youtube className="h-4 w-4" />
                </a>
                <a
                  href={COMPANY_CONFIG.social.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  className="rounded-lg bg-white/10 px-2.5 py-1.5 text-xs font-bold text-slate-200 transition hover:bg-brand-sky hover:text-white"
                >
                  𝕏
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Office Locations Strip */}
        <div className="mt-10 grid gap-6 border-t border-white/10 pt-8 md:grid-cols-3">
          {COMPANY_CONFIG.contact.offices.map((office) => (
            <div key={office.label} className="text-xs text-slate-300">
              <p className="font-bold text-white">{office.label}</p>
              <p className="mt-1 leading-relaxed">{office.address}</p>
              <p className="mt-1 text-brand-sky">Phone: {office.phone}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-slate-950/30">
        <div className="container-corporate flex flex-col items-center justify-between gap-3 py-5 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {COMPANY_CONFIG.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy/" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms-and-conditions/" className="hover:text-white">Terms &amp; Conditions</Link>
            <Link to="/contact/" className="hover:text-white">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
