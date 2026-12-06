import { useInView } from '../hooks/useScrollAnimations';

export default function RevealSection({ children, className = '', id }) {
  const { ref, isVisible } = useInView({ threshold: 0.08 });

  return (
    <div
      id={id}
      ref={ref}
      className={`reveal-on-scroll transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
}
