import RevealSection from './RevealSection';
import { useCountUp, useInView } from '../hooks/useScrollAnimations';

const ABOUT_IMAGE =
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85';

function StatItem({ stat, isVisible }) {
  const count = useCountUp(stat.target, isVisible);

  return (
    <div className="bg-surface-container/60 lg:bg-transparent rounded-2xl lg:rounded-none p-4 lg:p-0 text-center lg:text-left">
      <p className="font-headline-sm text-headline-sm text-primary mb-1 font-semibold">
        {count}
        {stat.suffix}
        <span className="hidden sm:inline">{stat.unit}</span>
      </p>
      <p className="font-label-sm sm:font-body-md text-label-sm sm:text-body-md text-on-surface-variant">
        <span className="sm:hidden block">{stat.unit.trim()}</span>
        {stat.sub}
      </p>
    </div>
  );
}

export default function About({ t }) {
  const { ref: statsRef, isVisible: statsVisible } = useInView({ threshold: 0.25 });

  return (
    <RevealSection id="biz-haqimizda">
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-3xl lg:rounded-xl overflow-hidden shadow-md bg-surface-container">
              <img
                src={ABOUT_IMAGE}
                alt="Soft Bean cozy coffee shop interior"
                loading="lazy"
                className="w-full h-64 sm:h-80 lg:h-[460px] object-cover hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <h2 className="font-headline-md text-headline-md text-on-background mb-4 md:mb-6">
              {t.about.title}
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 md:mb-10">
              {t.about.description}
            </p>

            <div
              ref={statsRef}
              className="grid grid-cols-3 gap-3 sm:gap-6 lg:pt-8 lg:border-t lg:border-outline-variant/40"
            >
              {t.about.stats.map((stat, idx) => (
                <StatItem key={idx} stat={stat} isVisible={statsVisible} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </RevealSection>
  );
}
