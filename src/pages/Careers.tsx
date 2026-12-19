import { useEffect, useRef, useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useI18n } from '../i18n';
import {
    CAREER_AREAS,
    RESUME_ACCEPT,
    SENIORITY_LEVELS,
    WORK_MODES,
    type CareerArea,
    type SeniorityLevel,
    type WorkMode,
} from '../config/careerOptions';
import { publicContact } from '../config/publicContact';
import {
    buildCareerPayload,
    careersEndpointConfigured,
    checkResume,
    submitCareer,
    type ResumeProblem,
} from '../services/careersService';

// Página "Trabalhe conosco" (/trabalhe-conosco). Textos em src/i18n/locales/*.json (careers.*).
// Só entra no site com VITE_CAREERS_ENABLED=true (ver src/config/siteFeatures.ts).

const EMPTY_FORM = {
    name: '',
    email: '',
    phone: '',
    city: '',
    area: '' as CareerArea | '',
    workMode: '' as WorkMode | '',
    level: '' as SeniorityLevel | '',
    linkedin: '',
    message: '',
    hp: '',
};

const inputClass =
    'w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#1781ab] focus:ring-2 focus:ring-[#1781ab]/20 outline-none transition-all bg-white';

export const Careers = () => {
    const { t, lang } = useI18n();
    const [formData, setFormData] = useState(EMPTY_FORM);
    const [resume, setResume] = useState<File | null>(null);
    const [resumeProblem, setResumeProblem] = useState<ResumeProblem | null>(null);
    const [consent, setConsent] = useState(false);
    const [sending, setSending] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [sendError, setSendError] = useState(false);
    const fileInput = useRef<HTMLInputElement>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        const problem = checkResume(file);
        setResume(problem ? null : file);
        setResumeProblem(file ? problem : null);
        if (problem && fileInput.current) fileInput.current.value = '';
    };

    const canSend =
        careersEndpointConfigured &&
        consent &&
        !sending &&
        Boolean(formData.name.trim() && formData.email.trim() && formData.area && formData.workMode && resume);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!canSend || !resume) {
            if (!resume) setResumeProblem('missing');
            return;
        }
        setSending(true);
        setSendError(false);
        const result = await submitCareer(buildCareerPayload({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            city: formData.city,
            area: formData.area,
            workMode: formData.workMode,
            level: formData.level,
            linkedin: formData.linkedin,
            message: formData.message,
            honeypot: formData.hp,
        }, resume, lang));
        setSending(false);

        if (result.status === 'sent') {
            setSubmitted(true);
            setFormData(EMPTY_FORM);
            setResume(null);
            setConsent(false);
            if (fileInput.current) fileInput.current.value = '';
        } else {
            if (result.status === 'failed') console.warn('Candidatura não enviada ao Odoo:', result.error);
            setSendError(true);
        }
    };

    const options = (keys: readonly string[], prefix: string) =>
        keys.map((key) => ({ value: key, label: t(`careers.form.${prefix}.${key}`) }));

    return (
        <>
            <Header />
            <main>
                <section className="relative bg-white pt-40 pb-12 md:pt-48 md:pb-16">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
                        <span className="homepage-kicker mb-5">{t('careers.kicker')}</span>
                        <h1 className="odoo-section-title mb-6">{t('careers.title')}</h1>
                        <p className="section-subtitle max-w-3xl mx-auto">{t('careers.intro')}</p>
                    </div>
                </section>

                <section className="py-16 lg:py-20 bg-brand-light">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
                        <div className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-gray-100">
                            {submitted ? (
                                <div className="flex items-center justify-center min-h-[320px] flex-col text-center">
                                    <div className="w-20 h-20 bg-[#1781ab]/10 rounded-full flex items-center justify-center text-[#1781ab] mb-6">
                                        <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <h2 className="text-2xl font-bold text-gray-800 mb-2">{t('careers.form.successTitle')}</h2>
                                    <p className="text-gray-600 max-w-md">{t('careers.form.successMessage')}</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <Field label={t('careers.form.name')} required>
                                            <input name="name" className={inputClass} value={formData.name} onChange={handleChange} required autoComplete="name" />
                                        </Field>
                                        <Field label={t('careers.form.email')} required>
                                            <input name="email" type="email" className={inputClass} value={formData.email} onChange={handleChange} required autoComplete="email" />
                                        </Field>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <Field label={t('careers.form.phone')}>
                                            <input name="phone" type="tel" className={inputClass} value={formData.phone} onChange={handleChange} autoComplete="tel" />
                                        </Field>
                                        <Field label={t('careers.form.city')}>
                                            <input name="city" className={inputClass} value={formData.city} onChange={handleChange} autoComplete="address-level2" />
                                        </Field>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <Select name="area" label={t('careers.form.area')} required placeholder={t('careers.form.selectPlaceholder')} options={options(CAREER_AREAS, 'areaOptions')} value={formData.area} onChange={handleChange} />
                                        <Select name="workMode" label={t('careers.form.workMode')} required placeholder={t('careers.form.selectPlaceholder')} options={options(WORK_MODES, 'workModeOptions')} value={formData.workMode} onChange={handleChange} />
                                        <Select name="level" label={t('careers.form.level')} placeholder={t('careers.form.selectPlaceholder')} options={options(SENIORITY_LEVELS, 'levelOptions')} value={formData.level} onChange={handleChange} />
                                    </div>
                                    <Field label={t('careers.form.linkedin')}>
                                        <input name="linkedin" type="url" className={inputClass} value={formData.linkedin} onChange={handleChange} placeholder="https://www.linkedin.com/in/..." />
                                    </Field>

                                    <div>
                                        <p className="text-sm text-gray-600 bg-[#E4F1F7] rounded-xl px-4 py-3 mb-3">{t('careers.form.sensitiveNotice')}</p>
                                        <Field label={t('careers.form.resume')} required>
                                            <input
                                                ref={fileInput}
                                                name="resume"
                                                type="file"
                                                accept={RESUME_ACCEPT}
                                                onChange={handleFile}
                                                className="block w-full text-sm text-gray-600 file:mr-4 file:rounded-full file:border file:border-[#1781ab]/40 file:bg-white file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#1781ab] hover:file:bg-[#1781ab] hover:file:text-white"
                                            />
                                        </Field>
                                        <p className="text-xs text-gray-500 mt-2">{t('careers.form.resumeHint')}</p>
                                        {resumeProblem && (
                                            <p className="text-red-600 text-xs mt-2 font-medium">{t(`careers.form.resumeError.${resumeProblem}`)}</p>
                                        )}
                                    </div>

                                    <Field label={t('careers.form.message')}>
                                        <textarea name="message" rows={4} className={`${inputClass} resize-none`} value={formData.message} onChange={handleChange} />
                                    </Field>

                                    {/* Campo isca: escondido das pessoas, preenchido por robôs. O Odoo descarta o envio. */}
                                    <div className="absolute -left-[10000px] w-px h-px overflow-hidden" aria-hidden="true">
                                        <label>
                                            Fax
                                            <input type="text" name="hp" tabIndex={-1} autoComplete="off" value={formData.hp} onChange={handleChange} />
                                        </label>
                                    </div>

                                    {/* Consentimento: a caixa nunca vem marcada. Texto provisório até a aprovação do advogado. */}
                                    <label className="flex items-start gap-3 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={consent}
                                            onChange={(e) => setConsent(e.target.checked)}
                                            className="mt-1 h-5 w-5 flex-shrink-0 rounded border-gray-300 accent-[#1781ab] cursor-pointer"
                                        />
                                        <span className="text-sm text-gray-600 select-none">
                                            {t('careers.form.consentBefore')}
                                            <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-[#1781ab] hover:underline font-medium">
                                                {t('careers.form.privacyLink')}
                                            </a>
                                            {t('careers.form.consentAfter').replace('{email}', publicContact.email)}
                                        </span>
                                    </label>

                                    {!careersEndpointConfigured && (
                                        <p className="text-sm text-gray-500">{t('careers.form.unavailable')}</p>
                                    )}
                                    {sendError && (
                                        <p className="text-red-600 text-sm font-medium">{t('careers.form.error')}</p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={!canSend}
                                        className={`w-full bg-[#1781ab] hover:bg-[#136c90] text-white font-semibold py-3.5 rounded-full shadow-md transition-all ${canSend ? '' : 'opacity-50 cursor-not-allowed'}`}
                                    >
                                        {sending ? t('careers.form.sending') : t('careers.form.submit')}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    );
};

const Field = ({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) => (
    <label className="block">
        <span className="block text-sm font-medium text-gray-700 mb-1">
            {label}
            {required && <span className="text-[#1781ab]"> *</span>}
        </span>
        {children}
    </label>
);

interface SelectProps {
    name: string;
    label: string;
    placeholder: string;
    options: { value: string; label: string }[];
    value: string;
    required?: boolean;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const Select = ({ name, label, placeholder, options, value, required, onChange }: SelectProps) => (
    <Field label={label} required={required}>
        <select name={name} className={`${inputClass} ${value ? 'text-gray-900' : 'text-gray-400'}`} value={value} onChange={onChange} required={required}>
            <option value="">{placeholder}</option>
            {options.map((opt) => (
                <option key={opt.value} value={opt.value} className="text-gray-900">{opt.label}</option>
            ))}
        </select>
    </Field>
);
