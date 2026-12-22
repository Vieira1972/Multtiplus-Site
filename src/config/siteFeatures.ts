// Endereços externos do site, lidos no build (variáveis da Vercel).
// Mudar uma variável no painel da Vercel só vale depois de um novo deploy.

// Portal do cliente do Odoo da Multtiplus: chamados de suporte, faturas e assinatura.
// O login é o do portal do Odoo; o site não guarda nenhuma credencial.
export const CUSTOMER_PORTAL_URL =
    import.meta.env.VITE_CUSTOMER_PORTAL_URL?.trim() || 'https://multtiplus.odoo.com/my';

// Suporte ao cliente (CR-SITE-002): formulário de chamado do Helpdesk do Odoo e e-mail do time.
// Vazio = o item não aparece. Preencher só quando o time de suporte estiver pronto no Odoo.
export const SUPPORT_TICKET_URL = import.meta.env.VITE_SUPPORT_TICKET_URL?.trim() || '';
export const SUPPORT_EMAIL = import.meta.env.VITE_SUPPORT_EMAIL?.trim() || '';
