import { useState } from 'react';
import RevealSection from './RevealSection';
import { useInView } from '../hooks/useScrollAnimations';

export default function Menu({ t, onAddToOrder, cartCount }) {
  const [activeCategory, setActiveCategory] = useState('coffee');
  const { ref: gridRef, isVisible: gridVisible } = useInView({ threshold: 0.08 });

  const items = t.menu.items[activeCategory] || [];

  return (
    <RevealSection id="menyu">
      <section className="bg-surface-container-low py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          {/* Header + Filter Pills */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="font-headline-md text-headline-md text-on-background">
                  {t.menu.title}
                </h2>
                {cartCount > 0 && (
                  <span className="px-3 py-1 rounded-full bg-primary text-on-primary font-label-sm text-label-sm">
                    {cartCount} {t.menu.selectedBadge}
                  </span>
                )}
              </div>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                {t.menu.subtitle}
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2.5 sm:gap-3"
              role="tablist"
              aria-label={t.menu.title}
            >
              {t.menu.categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`font-label-lg text-label-lg px-5 py-2.5 rounded-full transition-all duration-200 ${
                      isActive
                        ? 'bg-primary text-on-primary shadow-sm'
                        : 'bg-secondary-container text-on-surface-variant hover:text-primary'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Menu Cards Grid: 1 col on mobile, 2 on sm, 4 on lg */}
          <div
            ref={gridRef}
            key={activeCategory}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {items.map((item, idx) => (
              <div
                key={item.id}
                style={{
                  animationDelay: gridVisible ? `${idx * 70}ms` : '0ms',
                }}
                className={`group bg-secondary-container rounded-xl p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md ${
                  gridVisible ? 'animate-card-in' : 'opacity-0'
                }`}
              >
                <div>
                  <div className="rounded-lg overflow-hidden mb-4 bg-surface-container">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="font-title-lg text-title-lg text-on-surface mb-1">
                    {item.name}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="font-title-md text-title-md text-primary font-medium">
                    {item.price}
                  </span>
                  <button
                    type="button"
                    aria-label={`${item.name} ${t.menu.addLabel}`}
                    onClick={() => onAddToOrder(item.name)}
                    className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary-container transition-all duration-200 active:scale-90 shadow-sm"
                  >
                    <span className="material-symbols-outlined text-body-lg">add</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </RevealSection>
  );
}
