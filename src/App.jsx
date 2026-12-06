import { useEffect, useRef, useState } from 'react';
import { translations } from './data/translations';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import SignatureDrinks from './components/SignatureDrinks';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';

const STORAGE_KEY = 'soft_bean_lang';

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'ru' || saved === 'uz' ? saved : 'uz';
    } catch {
      return 'uz';
    }
  });

  const [cartCount, setCartCount] = useState(0);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const t = translations[lang];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang;
    document.title = t.metaTitle;
  }, [lang, t.metaTitle]);

  const handleAddToOrder = (drinkName) => {
    setCartCount((c) => c + 1);
    setToastMessage(`${drinkName} ${t.menu.addedSuffix}`);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-background text-on-background">
      <Navbar lang={lang} setLang={setLang} t={t} />

      <main>
        <Hero lang={lang} t={t} />
        <About t={t} />
        <Menu t={t} onAddToOrder={handleAddToOrder} cartCount={cartCount} />
        <SignatureDrinks lang={lang} t={t} />
        <Gallery t={t} />
        <Reviews t={t} />
        <Contact lang={lang} t={t} />
      </main>

      <Footer t={t} />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 bg-inverse-surface text-inverse-on-surface px-6 py-3.5 rounded-xl shadow-lg font-label-lg text-label-lg transition-all duration-300"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
