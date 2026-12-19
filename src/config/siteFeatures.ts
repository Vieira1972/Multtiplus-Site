// Endereços e chaves de liga/desliga do site, lidos no build (variáveis da Vercel).
// Mudar uma variável no painel da Vercel só vale depois de um novo deploy.

// Portal do cliente do Odoo da Multtiplus: chamados de suporte, faturas e assinatura.
// O login é o do portal do Odoo; o site não guarda nenhuma credencial.
export const CUSTOMER_PORTAL_URL =
    import.meta.env.VITE_CUSTOMER_PORTAL_URL?.trim() || 'https://multtiplus.odoo.com/my';

// Página "Trabalhe conosco": só aparece com VITE_CAREERS_ENABLED=true.
// Fica desligada até o texto de privacidade ser aprovado pelo advogado.
export const CAREERS_ENABLED = import.meta.env.VITE_CAREERS_ENABLED?.trim() === 'true';

export const CAREERS_PATH = '/trabalhe-conosco';
