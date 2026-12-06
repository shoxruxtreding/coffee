import RevealSection from './RevealSection';

export default function Reviews({ t }) {
  return (
    <RevealSection>
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
          <h2 className="font-headline-md text-headline-md text-on-background mb-3">
            {t.reviews.title}
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            {t.reviews.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.reviews.items.map((review) => (
            <article
              key={review.name}
              className="bg-secondary-container rounded-xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-primary mb-4"
                  aria-label="5 out of 5 stars"
                >
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined text-body-lg"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="font-body-lg text-body-lg text-on-surface mb-6">
                  {review.quote}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-outline-variant/40">
                <img
                  src={review.avatar}
                  alt={review.name}
                  loading="lazy"
                  className="w-11 h-11 rounded-full object-cover"
                />
                <div>
                  <p className="font-title-md text-title-md text-on-surface">
                    {review.name}
                  </p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    {review.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </RevealSection>
  );
}
