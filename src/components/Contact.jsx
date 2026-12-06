import RevealSection from './RevealSection';
import {
  cafeConfig,
  getTelegramBookingUrl,
  getTelegramProfileUrl,
} from '../config/cafeConfig';

const MAP_IMAGE =
  'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80';

export default function Contact({ lang, t }) {
  const bookingUrl = getTelegramBookingUrl(lang);
  const telegramProfileUrl = getTelegramProfileUrl();

  return (
    <RevealSection id="aloqa">
      <section className="bg-surface-container-low py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h2 className="font-headline-md text-headline-md text-on-background mb-3">
                  {t.contact.title}
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  {t.contact.subtitle}
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary mt-0.5">
                    location_on
                  </span>
                  <div>
                    <p className="font-label-lg text-label-lg text-on-surface">
                      {t.contact.addressLabel}
                    </p>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {cafeConfig.address[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary mt-0.5">
                    schedule
                  </span>
                  <div>
                    <p className="font-label-lg text-label-lg text-on-surface">
                      {t.contact.hoursLabel}
                    </p>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {cafeConfig.workingHours[lang]}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary mt-0.5">
                    call
                  </span>
                  <div>
                    <p className="font-label-lg text-label-lg text-on-surface">
                      {t.contact.phoneLabel}
                    </p>
                    <a
                      href={cafeConfig.phoneHref}
                      className="font-body-md text-body-md text-on-surface-variant hover:text-primary transition-colors"
                    >
                      {cafeConfig.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3">
                <a
                  href={telegramProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-secondary-container text-on-surface font-label-lg text-label-lg px-5 py-3 rounded-xl hover:bg-surface-container-highest transition-colors duration-200"
                >
                  <span className="material-symbols-outlined text-body-lg text-primary">
                    send
                  </span>
                  <span>{t.contact.telegram}</span>
                </a>
                <a
                  href={cafeConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-secondary-container text-on-surface font-label-lg text-label-lg px-5 py-3 rounded-xl hover:bg-surface-container-highest transition-colors duration-200"
                >
                  <span className="material-symbols-outlined text-body-lg text-primary">
                    photo_camera
                  </span>
                  <span>{t.contact.instagram}</span>
                </a>
              </div>

              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label-lg text-label-lg px-8 py-4 rounded-xl hover:bg-primary-container transition-all duration-200 active:scale-95 shadow-md animate-gentle-pulse"
              >
                <span className="material-symbols-outlined text-body-lg">
                  event_available
                </span>
                <span>{t.contact.bookTelegram}</span>
              </a>
            </div>

            {/* Right Map Card */}
            <div className="lg:col-span-7">
              <a
                href={cafeConfig.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block rounded-xl overflow-hidden shadow-md bg-surface-container"
              >
                <img
                  src={MAP_IMAGE}
                  alt={cafeConfig.address[lang]}
                  loading="lazy"
                  className="w-full h-64 sm:h-80 lg:h-[420px] object-cover sepia-[0.25] contrast-[0.95] group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/55 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="bg-surface/95 backdrop-blur-sm px-4 py-2.5 rounded-xl shadow-sm">
                    <p className="font-title-md text-title-md text-on-surface">
                      {cafeConfig.cafeName}
                    </p>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {cafeConfig.address[lang]}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 bg-primary text-on-primary font-label-lg text-label-lg px-4 py-2.5 rounded-xl shadow-sm">
                    <span className="material-symbols-outlined text-[18px]">
                      open_in_new
                    </span>
                    {t.contact.openMap}
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </RevealSection>
  );
}
