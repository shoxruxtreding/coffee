import { cafeConfig } from '../config/cafeConfig';

export default function Footer({ t }) {
  const navLinks = [
    { href: '#menyu', label: t.nav.menu },
    { href: '#biz-haqimizda', label: t.nav.about },
    { href: '#galereya', label: t.nav.gallery },
    { href: '#aloqa', label: t.nav.contact },
  ];

  return (
    <footer className="w-full bg-surface-container">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <a
          href="#"
          className="font-headline-sm text-headline-sm text-on-surface font-bold"
        >
          {cafeConfig.cafeName}
        </a>

        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2" aria-label="Footer navigation">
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

        <p className="font-body-md text-body-md text-on-surface-variant text-center md:text-right">
          {t.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
