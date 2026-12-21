// Endereços externos do site, lidos no build (variáveis da Vercel).
// Mudar uma variável no painel da Vercel só vale depois de um novo deploy.

// Portal do cliente do Odoo da Multtiplus: chamados de suporte, faturas e assinatura.
// O login é o do portal do Odoo; o site não guarda nenhuma credencial.
export const CUSTOMER_PORTAL_URL =
    import.meta.env.VITE_CUSTOMER_PORTAL_URL?.trim() || 'https://multtiplus.odoo.com/my';

// "Trabalhe conosco": página de vagas do próprio Odoo (app Recrutamento + Vagas online),
// onde a pessoa preenche o formulário e anexa o currículo. O site só leva até lá.
// Vazio = o link não aparece. Preencher só quando a página do Odoo estiver pronta,
// com a identidade da Multtiplus e o texto de privacidade aprovado pelo advogado.
export const CAREERS_URL = import.meta.env.VITE_CAREERS_URL?.trim() || '';
