import { getTelegramBookingUrl } from '../config/cafeConfig';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1800&q=85';

export default function Hero({ lang, t }) {
  const bookingUrl = getTelegramBookingUrl(lang);

  return (
    <section className="relative w-full min-h-[600px] md:min-h-[640px] flex items-center overflow-hidden">
      {/* Background Image + Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGE}
          alt="Soft Bean specialty latte art coffee"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/25" />

        {/* Soft Rising Steam Animation above Coffee Cup Area */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[18%] md:right-[24%] top-[28%] flex items-end gap-4 opacity-70"
        >
          <span className="animate-steam-1 block w-6 h-24 rounded-full bg-gradient-to-t from-surface-container-lowest/40 via-surface-container-lowest/20 to-transparent blur-md" />
          <span className="animate-steam-2 block w-8 h-32 rounded-full bg-gradient-to-t from-surface-container-lowest/45 via-surface-container-lowest/20 to-transparent blur-lg" />
          <span className="animate-steam-3 block w-5 h-20 rounded-full bg-gradient-to-t from-surface-container-lowest/35 via-surface-container-lowest/15 to-transparent blur-md" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 w-full">
        <div className="max-w-xl animate-fade-up">
          <span className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-primary bg-surface-container px-4 py-1.5 rounded-full mb-6 shadow-sm">
            <span className="material-symbols-outlined text-[16px] text-primary">
              local_cafe
            </span>
            {t.hero.badge}
          </span>

          <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background mb-5 md:mb-6">
            {t.hero.title}
          </h1>

          <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 md:mb-10">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href="#menyu"
              className="bg-primary text-on-primary font-label-lg text-label-lg px-8 py-4 rounded-xl hover:bg-primary-container transition-all duration-200 active:scale-95 shadow-md text-center"
            >
              {t.hero.ctaMenu}
            </a>

            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-surface/60 backdrop-blur-sm border border-primary text-on-surface font-label-lg text-label-lg px-8 py-4 rounded-xl hover:bg-surface-container transition-all duration-200 active:scale-95 text-center animate-gentle-pulse"
            >
              {t.hero.ctaBook}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
