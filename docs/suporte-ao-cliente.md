# Suporte ao cliente

Pedido de mudança: **CR-SITE-002**, fase 1. O site só leva até o Helpdesk do Odoo da Multtiplus:
não guarda login nem dado de chamado.

| Item | Onde aparece | Variável | Vazia |
|---|---|---|---|
| "Área do cliente" (abre o portal do Odoo numa aba nova) | Menu do computador (a partir de 1280 px), menu do celular e rodapé | `VITE_CUSTOMER_PORTAL_URL` | aparece e abre `https://multtiplus.odoo.com/my` |
| "Abrir chamado" (abre o formulário do Odoo numa aba nova) | Menu do celular, rodapé e contato | `VITE_SUPPORT_TICKET_URL` | não aparece |
| E-mail de suporte | Rodapé e contato | `VITE_SUPPORT_EMAIL` | não aparece |

O menu do computador não tem "Abrir chamado" de propósito: ele já tem "Área do cliente" e
"Fale Conosco".

Os textos ficam em `support.*`, `header.customerArea` e `footer.customerArea`, em `src/i18n/locales/*.json`.

Antes de preencher as variáveis de suporte na Vercel:

1. Time "Suporte Multtiplus" criado no Helpdesk, com o formulário web publicado.
2. Alias do e-mail de suporte recebendo e respondendo.
3. Novo deploy depois de preencher (as variáveis entram no build).

O chat do Odoo é a fase 2 e ainda não está no site.
