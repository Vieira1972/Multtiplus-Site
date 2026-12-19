import type { Locale } from '../i18n/I18nContext';
import {
    CAREERS_CONSENT_VERSION,
    RESUME_EXTENSIONS,
    RESUME_MAX_BYTES,
    type CareerArea,
    type SeniorityLevel,
    type WorkMode,
} from '../config/careerOptions';

// Envio do "Trabalhe conosco" para o Recrutamento do Odoo.
// Vai como multipart/form-data, porque leva o arquivo do currículo.
// Contrato documentado em docs/odoo-careers-endpoint.md

export type CareerFormData = {
    name: string;
    email: string;
    phone: string;
    city: string;
    area: CareerArea | '';
    workMode: WorkMode | '';
    level: SeniorityLevel | '';
    linkedin: string;
    message: string;
    honeypot: string;
};

export type CareerResult =
    | { status: 'sent' }
    | { status: 'unavailable' }
    | { status: 'failed'; error: string };

export type ResumeProblem = 'missing' | 'type' | 'size';

const ENDPOINT = import.meta.env.VITE_CAREERS_ENDPOINT?.trim();
const TIMEOUT_MS = 20000;

export const careersEndpointConfigured = Boolean(ENDPOINT);

export const checkResume = (file: File | null): ResumeProblem | null => {
    if (!file) return 'missing';
    const name = file.name.toLowerCase();
    if (!RESUME_EXTENSIONS.some((ext) => name.endsWith(ext))) return 'type';
    if (file.size > RESUME_MAX_BYTES) return 'size';
    return null;
};

export const buildCareerPayload = (form: CareerFormData, resume: File, lang: Locale): FormData => {
    const data = new FormData();
    data.append('nome', form.name.trim());
    data.append('email', form.email.trim());
    data.append('telefone', form.phone.trim());
    data.append('cidade', form.city.trim());
    data.append('area', form.area);
    data.append('forma_trabalho', form.workMode);
    data.append('nivel', form.level);
    data.append('linkedin', form.linkedin.trim());
    data.append('mensagem', form.message.trim());
    data.append('aceite_privacidade', 'true');
    data.append('aceite_privacidade_em', new Date().toISOString());
    data.append('aceite_privacidade_versao', CAREERS_CONSENT_VERSION);
    data.append('idioma', lang);
    data.append('pagina', window.location.href);
    data.append('hp', form.honeypot);
    data.append('curriculo', resume, resume.name);
    return data;
};

/**
 * Envia a candidatura ao Odoo. Nunca lança erro.
 * Diferente do contato, aqui não existe caminho alternativo (o currículo não vai
 * por WhatsApp nem por e-mail, para ficar sob o controle de consentimento),
 * então a falha é mostrada para a pessoa tentar de novo.
 */
export const submitCareer = async (payload: FormData): Promise<CareerResult> => {
    if (!ENDPOINT) return { status: 'unavailable' };

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

    try {
        const response = await fetch(ENDPOINT, {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: payload,
            signal: controller.signal,
        });
        if (!response.ok) {
            const body = await response.json().catch(() => ({})) as { error?: string };
            return { status: 'failed', error: `HTTP ${response.status}${body.error ? `: ${body.error}` : ''}` };
        }
        return { status: 'sent' };
    } catch (err) {
        return { status: 'failed', error: err instanceof Error ? err.message : String(err) };
    } finally {
        clearTimeout(timer);
    }
};
