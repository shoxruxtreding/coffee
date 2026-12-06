import RevealSection from './RevealSection';
import { cafeConfig } from '../config/cafeConfig';

const GALLERY_COLUMNS = [
  [
    {
      src: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80',
      alt: 'Barista pouring latte art',
      height: 'h-64 md:h-72',
    },
    {
      src: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
      alt: 'Freshly baked croissants',
      height: 'h-48',
    },
  ],
  [
    {
      src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
      alt: 'Cozy cafe corner',
      height: 'h-48',
    },
    {
      src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
      alt: 'Pour-over coffee brewing',
      height: 'h-64 md:h-72',
    },
  ],
  [
    {
      src: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80',
      alt: 'Freshly roasted specialty coffee beans',
      height: 'h-64',
    },
    {
      src: 'https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=800&q=80',
      alt: 'Quiet reading nook with coffee',
      height: 'h-56',
    },
  ],
  [
    {
      src: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=800&q=80',
      alt: 'Warm cafe storefront',
      height: 'h-56',
    },
    {
      src: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
      alt: 'Iced lattes in afternoon sunlight',
      height: 'h-64',
    },
  ],
];

export default function Gallery({ t }) {
  return (
    <RevealSection id="galereya">
      <section className="bg-surface-container-low py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
            <div>
              <h2 className="font-headline-md text-headline-md text-on-background mb-2">
                {t.gallery.title}
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                {t.gallery.subtitle}
              </p>
            </div>
            <a
              href={cafeConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-label-lg text-label-lg text-primary hover:text-primary-container transition-colors duration-200"
            >
              <span>{t.gallery.followCta}</span>
              <span className="material-symbols-outlined text-body-lg">
                open_in_new
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {GALLERY_COLUMNS.map((column, colIdx) => (
              <div key={colIdx} className="space-y-6">
                {column.map((photo, photoIdx) => (
                  <div
                    key={photoIdx}
                    className="rounded-xl overflow-hidden bg-surface-container shadow-sm"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className={`w-full ${photo.height} object-cover hover:scale-105 transition-transform duration-500`}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </RevealSection>
  );
}
