// Título, descrição e endereço canônico de cada página, usados em dois lugares:
// - no build (scripts/prerender.mjs), que grava o HTML pronto de cada página;
// - no navegador (SeoManager em App.tsx), ao trocar de página.
// Textos seguem o Oráculo Multtiplus: "parceiro Odoo" (sem selo Silver), sem preços.

import { SERVICE_META, SERVICE_SLUGS, servicePath } from './content/servicePages';
import { CAREERS_ENABLED, CAREERS_PATH } from './config/siteFeatures';

export const SITE_URL = 'https://www.multtiplus.com.br';

export type PageMeta = {
    title: string;
    description: string;
};

export const PAGES: Record<string, PageMeta> = {
    '/': {
        title: 'Multtiplus | Implantação do ERP Odoo e soluções de TI',
        description:
            'Integradora de TI e parceira Odoo desde 2017. Implantação, customização e suporte do ERP Odoo, desenvolvimento sob medida, IA, cloud e consultoria em processos.',
    },
    ...Object.fromEntries(SERVICE_SLUGS.map((slug) => [servicePath(slug), SERVICE_META[slug]])),
    // Só existe com VITE_CAREERS_ENABLED=true (texto de privacidade aprovado).
    ...(CAREERS_ENABLED
        ? {
              [CAREERS_PATH]: {
                  title: 'Trabalhe conosco | Multtiplus',
                  description:
                      'Vagas e banco de talentos da Multtiplus: consultoria Odoo, desenvolvimento, dados e IA, gestão de projetos. CLT, PJ ou freelancer.',
              },
          }
        : {}),
    '/privacy-policy': {
        title: 'Política de Privacidade | Multtiplus',
        description:
            'Como a Multtiplus Technologies coleta, usa e protege dados pessoais, conforme a LGPD.',
    },
    '/cookies-policy': {
        title: 'Política de Cookies | Multtiplus',
        description: 'Quais cookies o site da Multtiplus usa e como você pode gerenciá-los.',
    },
    '/terms-of-use': {
        title: 'Termos de Uso | Multtiplus',
        description: 'Condições de uso do site da Multtiplus Technologies.',
    },
};

export const metaDaPagina = (path: string): PageMeta => PAGES[path] ?? PAGES['/'];

export const urlCanonica = (path: string) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);
