// Chaves fixas enviadas ao Odoo (iguais em qualquer idioma do site).
// Rótulos ficam nos arquivos de idioma: careers.form.areaOptions.<chave>, etc.
// Mudar ou remover uma chave quebra o de/para do lado do Odoo.

export const CAREER_AREAS = ['odoo', 'development', 'data_ai', 'projects', 'sales', 'other'] as const;
export const WORK_MODES = ['clt', 'pj_freelancer', 'internship'] as const;
export const SENIORITY_LEVELS = ['junior', 'mid', 'senior'] as const;

export type CareerArea = typeof CAREER_AREAS[number];
export type WorkMode = typeof WORK_MODES[number];
export type SeniorityLevel = typeof SENIORITY_LEVELS[number];

// Currículo: só PDF ou DOCX, até 5 MB.
export const RESUME_MAX_BYTES = 5 * 1024 * 1024;
export const RESUME_EXTENSIONS = ['.pdf', '.docx'] as const;
export const RESUME_ACCEPT =
    '.pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document';

// Versão do texto de consentimento que a pessoa aceitou. Trocar quando o advogado
// aprovar o texto final (e a cada mudança dele), para o Odoo saber qual foi aceito.
export const CAREERS_CONSENT_VERSION = 'rascunho-2026-12';
