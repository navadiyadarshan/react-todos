import { useEffect, useRef } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { applySeo, getSeo } from './lib/seo';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import City from './pages/City';
import Cities from './pages/Cities';
import Features from './pages/Features';
import About from './pages/About';
import Faq from './pages/Faq';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import License from './pages/License';
import TodoApp from './pages/TodoApp';
import NotFound from './pages/NotFound';

const useRouteChange = () => {
  const { pathname } = useLocation();
  const previous = useRef(null);

  useEffect(() => {
    applySeo(getSeo(pathname));
    if (previous.current !== null && previous.current !== pathname) {
      window.scrollTo(0, 0);
      document.getElementById('main').focus({ preventScroll: true });
    }
    previous.current = pathname;
  }, [pathname]);
};

export default function App() {
  useRouteChange();
  const isApp = useLocation().pathname === '/app';
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className={isApp ? 'app-page' : undefined}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/app" element={<TodoApp />} />
          <Route path="/features" element={<Features />} />
          <Route path="/todo-app" element={<Cities />} />
          <Route path="/todo-app/:city" element={<City />} />
          <Route path="/about" element={<About />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/mit-license" element={<License />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
