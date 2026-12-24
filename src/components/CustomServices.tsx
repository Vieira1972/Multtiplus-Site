import { useState } from 'react';
import { useI18n } from '../i18n';
import { CONTACT_PREFILL_EVENT } from '../utils/contactPrefill';
import { CUSTOMER_PORTAL_URL, SUPPORT_TICKET_URL } from '../config/siteFeatures';

// Card de suporte (último da lista): além do contato, leva quem já é cliente ao portal do Odoo.
const SUPPORT_CARD_INDEX = 9;

export const CustomServices = () => {
    const { t } = useI18n();
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const goToContact = (serviceTitle: string) => {
        setOpenIndex(null);
        window.dispatchEvent(new CustomEvent(CONTACT_PREFILL_EVENT, {
            detail: { message: `${t('customServices.ctaPrefill')} ${serviceTitle}\n\n` },
        }));
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        window.setTimeout(() => {
            const field = document.getElementById('contact-message') as HTMLTextAreaElement | null;
            if (!field) return;
            field.focus({ preventScroll: true });
            field.setSelectionRange(field.value.length, field.value.length);
        }, 700);
    };

    const subitemCounts = [0, 0, 4, 3, 2, 4, 0, 0, 0, 3];
    const categories = subitemCounts.map((subitemCount, index) => ({
        title: t(`customServices.items.${index}.title`),
        description: t(`customServices.items.${index}.description`),
        items: Array.from({ length: subitemCount }, (_, itemIndex) => t(`customServices.items.${index}.items.${itemIndex}`)),
    }));

    return (
        <section className="relative py-24 lg:py-32 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.25fr] gap-12 xl:gap-20 items-start">
                    <div className="lg:sticky lg:top-32">
                        <span className="homepage-kicker mb-5">
                            {t('customServices.kicker')}
                        </span>
                        <h2 className="odoo-section-title mb-6">
                            {t('customServices.title')}
                        </h2>
                        <p className="section-subtitle">
                            {t('customServices.subtitle')}
                        </p>
                        <p className="mt-6 text-sm font-medium text-[#6B7280]">
                            {t('customServices.hoverHint')}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
                        {categories.map((category, index) => {
                            const isOpen = openIndex === index;
                            const popoverId = `custom-service-detail-${index}`;
                            return (
                            <div
                                key={category.title}
                                className={`service-card-wrap group ${isOpen ? "is-open" : ""} ${index === categories.length - 1 && categories.length % 2 === 1 ? "md:col-span-2" : ""}`}
                                onMouseLeave={() => setOpenIndex((current) => (current === index ? null : current))}
                            >
                            <div
                                className="service-card h-full cursor-pointer"
                                style={{ animationDelay: `${index * 45}ms` }}
                                tabIndex={0}
                                role="button"
                                aria-expanded={isOpen}
                                aria-describedby={popoverId}
                                onClick={() => setOpenIndex(isOpen ? null : index)}
                                onKeyDown={(event) => {
                                    if (event.key === 'Enter' || event.key === ' ') {
                                        event.preventDefault();
                                        setOpenIndex(isOpen ? null : index);
                                    }
                                    if (event.key === 'Escape') setOpenIndex(null);
                                }}
                            >
                                <div className="flex items-start gap-3.5">
                                    <div className="service-card-marker mt-0.5">
                                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <div className="min-w-0">
                                        <div className="mb-2 text-xs font-bold text-tech-blue">
                                            {String(index + 1).padStart(2, '0')}
                                        </div>
                                        <h3 className="text-[0.9375rem] md:text-base font-semibold text-brand-dark leading-normal">
                                            {category.title}
                                        </h3>

                                        {category.items.length > 0 && (
                                            <div className="mt-4 flex flex-wrap gap-1.5">
                                                {category.items.map((item) => (
                                                    <span
                                                        key={item}
                                                        className="service-chip"
                                                    >
                                                        {item}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div id={popoverId} className="service-popover">
                                <p className="text-sm leading-relaxed text-[#3D4F5D]">
                                    {category.description}
                                </p>
                                <button
                                    type="button"
                                    className="service-popover-cta"
                                    onClick={() => goToContact(category.title)}
                                >
                                    {t('customServices.cta')}
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M13 6l6 6-6 6" />
                                    </svg>
                                </button>
                                {index === SUPPORT_CARD_INDEX && (
                                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                                        <a
                                            href={CUSTOMER_PORTAL_URL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm font-semibold text-[#12709A] hover:underline"
                                        >
                                            {t('customServices.customerCta')}
                                        </a>
                                        {SUPPORT_TICKET_URL && (
                                            <a
                                                href={SUPPORT_TICKET_URL}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-sm font-semibold text-[#12709A] hover:underline"
                                            >
                                                {t('support.openTicket')}
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>
                            </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full overflow-hidden pointer-events-none" style={{ lineHeight: 0 }}>
                <svg
                    viewBox="0 0 1440 120"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                    className="w-full h-12 md:h-24 lg:h-32 block"
                >
                    <path
                        d="M0,120 L1440,120 L1440,60 C960,0 480,0 0,60 Z"
                        fill="#F5F5F7"
                    />
                </svg>
            </div>
        </section>
    );
};
