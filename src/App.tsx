import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { CookieBanner } from './components/CookieBanner';
import { BackToTopButton } from './components/BackToTopButton';
import { metaDaPagina, urlCanonica } from './seo';
import { SERVICE_SLUGS, servicePath } from './content/servicePages';
import { ServicePage } from './pages/ServicePage';
import { Careers } from './pages/Careers';
import { CAREERS_ENABLED, CAREERS_PATH } from './config/siteFeatures';

// Páginas legais carregadas só quando abertas: o gerador de PDF da política de
// privacidade é pesado e não precisa entrar no carregamento da página inicial.
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy').then((m) => ({ default: m.PrivacyPolicy })));
const CookiesPolicy = lazy(() => import('./pages/CookiesPolicy').then((m) => ({ default: m.CookiesPolicy })));
const TermsOfUse = lazy(() => import('./pages/TermsOfUse').then((m) => ({ default: m.TermsOfUse })));

const definirMeta = (seletor: string, atributo: 'content' | 'href', valor: string) => {
  document.head.querySelector(seletor)?.setAttribute(atributo, valor);
};

// Atualiza título, descrição e endereço canônico ao trocar de página.
const SeoManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = metaDaPagina(pathname);
    const url = urlCanonica(pathname);
    document.title = meta.title;
    definirMeta('meta[name="description"]', 'content', meta.description);
    definirMeta('meta[property="og:title"]', 'content', meta.title);
    definirMeta('meta[property="og:description"]', 'content', meta.description);
    definirMeta('meta[property="og:url"]', 'content', url);
    definirMeta('link[rel="canonical"]', 'href', url);
  }, [pathname]);

  return null;
};

const ScrollToHash = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [hash]);

  return null;
};

// Conteúdo do site sem o roteador: o navegador usa o BrowserRouter (App, abaixo)
// e o build usa o StaticRouter para gravar o HTML de cada página (entry-server.tsx).
export function AppShell() {
  return (
      <div className="min-h-screen bg-white font-sans antialiased text-brand-dark selection:bg-[#1781ab]/20 selection:text-[#1781ab]">
        <ScrollToHash />
        <SeoManager />
        <CookieBanner />
        <BackToTopButton />
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            {SERVICE_SLUGS.map((slug) => (
              <Route key={slug} path={servicePath(slug)} element={<ServicePage slug={slug} />} />
            ))}

            {CAREERS_ENABLED && <Route path={CAREERS_PATH} element={<Careers />} />}

            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/cookies-policy" element={<CookiesPolicy />} />
            <Route path="/terms-of-use" element={<TermsOfUse />} />
          </Routes>
        </Suspense>
      </div>
  );
}

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

export default App;
