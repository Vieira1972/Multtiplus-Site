# Área do cliente e Trabalhe conosco

Pedido de mudança: **CR-SITE-001**. O site não guarda login, currículo nem dado de candidato:
os dois links levam a páginas do próprio Odoo da Multtiplus, sem código novo no Odoo.

## Área do cliente

O botão "Área do cliente" (menu, menu do celular e rodapé) abre o portal do Odoo numa aba nova.

- Endereço: `VITE_CUSTOMER_PORTAL_URL`; vazio usa `https://multtiplus.odoo.com/my`.
- No menu do computador o botão aparece a partir de 1280 px de largura; abaixo disso fica no rodapé
  e no menu recolhido.

## Trabalhe conosco

O link "Trabalhe conosco" do rodapé abre a página de vagas do Odoo (apps Recrutamento e Vagas
online), onde a pessoa preenche o formulário e anexa o currículo. Cada envio vira um candidato no
Recrutamento, com o arquivo anexado.

- Endereço: `VITE_CAREERS_URL` (ex.: `https://multtiplus.odoo.com/jobs`). Vazio = o link não aparece.

Antes de preencher a variável:

1. Página de vagas do Odoo publicada, com a logo, as cores (#1781AB) e a fonte (Poppins) da
   Multtiplus, e uma vaga aberta de "Banco de talentos".
2. Caixa de aceite obrigatória no formulário de candidatura, com o texto de privacidade aprovado pelo
   advogado (pelo editor do site do Odoo, sem código).
3. Novo deploy na Vercel (as variáveis entram no build).
