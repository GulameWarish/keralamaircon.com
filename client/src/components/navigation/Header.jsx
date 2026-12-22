import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { COMPANY_CONFIG, getWhatsAppUrl } from '@/config/company';
import { MAIN_NAVIGATION } from '@/data/navigation';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const navRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header ref={navRef} className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Main Sticky Navigation */}
      <div className="container-corporate flex h-20 items-center justify-between gap-4">
        <Link to="/" className="flex shrink-0 items-center gap-3 focus:outline-none">
          <img
            src={COMPANY_CONFIG.logo.src}
            alt={COMPANY_CONFIG.logo.alt}
            className="h-14 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main navigation">
          {MAIN_NAVIGATION.map((item) => {
            const hasChildren = Boolean(item.children?.length);
            const isOpen = openDropdown === item.label;

            if (!hasChildren) {
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'bg-brand-light text-brand-navy font-semibold'
                        : 'text-brand-dark hover:bg-brand-light hover:text-brand-blue'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            }

            return (
              <div
                key={item.path}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="flex items-center">
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition ${
                        isActive || isOpen
                          ? 'bg-brand-light text-brand-navy font-semibold'
                          : 'text-brand-dark hover:bg-brand-light hover:text-brand-blue'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </NavLink>
                </div>

                {isOpen && (
                  <div className="absolute left-0 top-full z-50 w-72 pt-1.5">
                    <div className="max-h-[70vh] overflow-y-auto rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                      {item.children.map((sub) => (
                        <Link
                          key={`${item.label}-${sub.label}`}
                          to={sub.path}
                          onClick={() => setOpenDropdown(null)}
                          className="block rounded-lg px-3.5 py-2 text-sm text-brand-dark transition hover:bg-brand-light hover:text-brand-blue"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 xl:flex">
          <Link to="/request-a-quote/" className="btn-primary px-4 py-2.5 text-xs sm:text-sm">
            <span>Request a Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 xl:hidden">
          <Link to="/request-a-quote/" className="btn-primary px-3 py-2 text-xs">
            Get Quote
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="rounded-lg border border-slate-200 p-2 text-brand-navy hover:bg-brand-light"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-6 pt-3 xl:hidden">
          <nav className="space-y-1" aria-label="Mobile navigation">
            {MAIN_NAVIGATION.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const isExpanded = mobileExpanded === item.label;

              if (!hasChildren) {
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2.5 text-sm font-medium ${
                        isActive ? 'bg-brand-light text-brand-navy font-semibold' : 'text-brand-dark'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              return (
                <div key={item.path} className="rounded-lg border border-slate-100">
                  <div className="flex items-center justify-between">
                    <Link
                      to={item.path}
                      className="flex-1 px-3 py-2.5 text-sm font-semibold text-brand-navy"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                      aria-label={`Toggle ${item.label} submenu`}
                      className="px-3 py-2.5 text-slate-600"
                    >
                      <ChevronDown className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                  {isExpanded && (
                    <div className="space-y-1 border-t border-slate-100 bg-brand-light/50 px-3 py-2">
                      {item.children.map((sub) => (
                        <Link
                          key={`${item.label}-mob-${sub.label}`}
                          to={sub.path}
                          className="block rounded px-2 py-1.5 text-sm text-brand-dark hover:text-brand-blue"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-slate-200 pt-4">
            <a href={COMPANY_CONFIG.contact.phoneHref} className="btn-secondary w-full justify-center">
              <Phone className="h-4 w-4" />
              <span>{COMPANY_CONFIG.contact.phoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent w-full justify-center"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
