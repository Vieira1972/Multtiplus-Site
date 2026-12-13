import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useI18n } from '../i18n';
import { SERVICE_CONTENT, SERVICE_SLUGS, servicePath } from '../content/servicePages';
import type { ServiceSlug } from '../content/servicePages';

// Página de um serviço (/servicos/<slug>). Textos em src/content/servicePages.ts.
export const ServicePage = ({ slug }: { slug: ServiceSlug }) => {
    const { lang } = useI18n();
    const { common, pages } = SERVICE_CONTENT[lang];
    const page = pages[slug];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    return (
        <>
            <Header />
            <main>
                <section className="relative bg-white pt-40 pb-16 md:pt-48 md:pb-20">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
                        <span className="homepage-kicker mb-5">{page.kicker}</span>
                        <h1 className="odoo-section-title mb-6">{page.title}</h1>
                        <p className="section-subtitle max-w-3xl mx-auto">{page.intro}</p>
                    </div>
                </section>

                <section className="py-16 lg:py-20 bg-brand-light">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
                        <h2 className="text-2xl md:text-3xl font-bold text-brand-dark mb-10 text-center">{common.whatWeDo}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {page.items.map((item) => (
                                <div key={item.title} className="service-card">
                                    <h3 className="text-lg font-semibold text-brand-dark mb-2">{item.title}</h3>
                                    <p className="text-[#4B5563] leading-relaxed">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-16 lg:py-20 bg-white">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-bold text-brand-dark mb-6">{common.whyTitle}</h2>
                            <ul className="space-y-4">
                                {common.why.map((linha) => (
                                    <li key={linha} className="flex gap-3 text-[#4B5563] leading-relaxed">
                                        <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-[#1781ab]" aria-hidden="true" />
                                        <span>{linha}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h2 className="text-2xl md:text-3xl font-bold text-brand-dark mb-6">{common.howTitle}</h2>
                            <div className="flex flex-wrap gap-3">
                                {common.how.map((modelo) => (
                                    <span key={modelo} className="service-chip">{modelo}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-16 lg:py-20 bg-brand-light">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
                        <h2 className="text-2xl md:text-3xl font-bold text-brand-dark mb-4">{common.ctaTitle}</h2>
                        <p className="section-subtitle mb-8">{common.ctaText}</p>
                        <Link
                            to="/#contact"
                            className="inline-flex items-center justify-center rounded-full bg-[#1781ab] hover:bg-[#12709a] text-white font-semibold py-3 px-8 transition-colors"
                        >
                            {common.ctaButton}
                        </Link>
                    </div>
                </section>

                <nav className="py-14 bg-white" aria-label={common.othersTitle}>
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl text-center">
                        <h2 className="text-xl font-bold text-brand-dark mb-6">{common.othersTitle}</h2>
                        <div className="flex flex-wrap justify-center gap-3">
                            {SERVICE_SLUGS.filter((outro) => outro !== slug).map((outro) => (
                                <Link key={outro} to={servicePath(outro)} className="service-chip hover:border-[#1781ab] hover:text-[#1781ab]">
                                    {pages[outro].nav}
                                </Link>
                            ))}
                        </div>
                    </div>
                </nav>
            </main>
            <Footer />
        </>
    );
};
