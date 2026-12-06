import RevealSection from './RevealSection';
import { useParallax } from '../hooks/useScrollAnimations';
import { getTelegramBookingUrl } from '../config/cafeConfig';

function ParallaxImage({ src, alt }) {
  const { ref, offset } = useParallax(0.05);

  return (
    <div
      ref={ref}
      className="rounded-xl overflow-hidden shadow-md bg-surface-container h-[260px] sm:h-[340px] lg:h-[380px]"
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{ transform: `translateY(${offset}px) scale(1.08)` }}
        className="w-full h-full object-cover transition-transform duration-150 ease-out will-change-transform"
      />
    </div>
  );
}

export default function SignatureDrinks({ lang, t }) {
  const bookingUrl = getTelegramBookingUrl(lang);

  return (
    <RevealSection>
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <h2 className="font-headline-md text-headline-md text-on-background mb-3">
            {t.signature.title}
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            {t.signature.subtitle}
          </p>
        </div>

        <div className="space-y-14 md:space-y-20">
          {t.signature.items.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <div
                key={item.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'order-1 lg:order-2' : ''
                  }`}
                >
                  <ParallaxImage src={item.image} alt={item.title} />
                </div>

                <div
                  className={`lg:col-span-6 ${
                    isReversed ? 'lg:pr-8 order-2 lg:order-1' : 'lg:pl-8'
                  }`}
                >
                  <span className="inline-block font-label-sm text-label-sm text-primary bg-surface-container px-3 py-1 rounded-full mb-4">
                    {item.badge}
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-background mb-4">
                    {item.title}
                  </h3>
                  <p className="font-body-lg text-body-lg text-on-surface-variant mb-6">
                    {item.description}
                  </p>
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors duration-200 group"
                  >
                    <span>{t.signature.orderCta}</span>
                    <span className="material-symbols-outlined text-body-lg transition-transform duration-200 group-hover:translate-x-1">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </RevealSection>
  );
}
