import { useState } from 'react';
import { cafeConfig, getTelegramBookingUrl } from '../config/cafeConfig';

export default function Navbar({ lang, setLang, t }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const bookingUrl = getTelegramBookingUrl(lang);

  const navLinks = [
    { href: '#menyu', label: t.nav.menu },
    { href: '#biz-haqimizda', label: t.nav.about },
    { href: '#galereya', label: t.nav.gallery },
    { href: '#aloqa', label: t.nav.contact },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 w-full z-50 bg-surface/90 backdrop-blur-md shadow-sm">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 md:px-10 py-4">
        <a
          href="#"
          className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight"
        >
          {cafeConfig.cafeName}
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label-lg text-label-lg text-on-surface-variant hover:text-primary transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-2 font-label-lg text-label-lg" role="group" aria-label="Language switcher">
            <button
              type="button"
              onClick={() => setLang('uz')}
              className={`transition-colors duration-200 ${
                lang === 'uz'
                  ? 'text-primary font-bold'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              UZ
            </button>
            <span className="text-outline-variant">|</span>
            <button
              type="button"
              onClick={() => setLang('ru')}
              className={`transition-colors duration-200 ${
                lang === 'ru'
                  ? 'text-primary font-bold'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              RU
            </button>
          </div>

          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary text-on-primary font-label-lg text-label-lg px-6 py-2.5 rounded-xl hover:bg-primary-container transition-all duration-200 active:scale-95 shadow-sm animate-gentle-pulse"
          >
            {t.nav.book}
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={t.nav.openMenu}
          aria-expanded={mobileOpen}
          className="md:hidden w-11 h-11 rounded-full bg-surface-container flex items-center justify-center text-on-surface active:scale-95 transition-all duration-200"
        >
          <span className="material-symbols-outlined">
            {mobileOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-surface-container-low px-6 pb-6 pt-2 shadow-md border-t border-outline-variant/20">
          <nav className="flex flex-col space-y-3" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="font-label-lg text-label-lg text-on-surface-variant hover:text-primary py-2 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-on-surface/10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface-container font-label-lg text-label-lg">
              <button
                type="button"
                onClick={() => setLang('uz')}
                className={`px-2 py-0.5 rounded-lg transition-colors ${
                  lang === 'uz'
                    ? 'bg-primary text-on-primary font-bold'
                    : 'text-on-surface-variant'
                }`}
              >
                UZ
              </button>
              <button
                type="button"
                onClick={() => setLang('ru')}
                className={`px-2 py-0.5 rounded-lg transition-colors ${
                  lang === 'ru'
                    ? 'bg-primary text-on-primary font-bold'
                    : 'text-on-surface-variant'
                }`}
              >
                RU
              </button>
            </div>

            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleNavClick}
              className="flex-1 text-center font-label-lg text-label-lg bg-primary text-on-primary px-5 py-3 rounded-xl active:scale-95 transition-all shadow-sm"
            >
              {t.nav.book}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
