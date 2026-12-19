# Área do cliente e Trabalhe conosco

Pedido de mudança: **CR-SITE-001**.

## Área do cliente

O botão "Área do cliente" (menu, menu do celular e rodapé) abre o portal do Odoo numa aba nova.
O site não tem login próprio e não guarda nenhuma credencial.

- Endereço: `VITE_CUSTOMER_PORTAL_URL`; vazio usa `https://multtiplus.odoo.com/my`.
- No menu do computador o botão aparece a partir de 1280 px de largura; abaixo disso fica no rodapé
  e no menu recolhido.

## Trabalhe conosco (`/trabalhe-conosco`)

A página, o link no rodapé e a entrada no HTML gerado no build só existem com
`VITE_CAREERS_ENABLED=true`. Fica desligada até o advogado aprovar o texto de privacidade.

Antes de ligar:

1. Advogado aprova o aviso de privacidade, a caixa de aceite e o aviso sobre dados sensíveis
   (`careers.*` em `src/i18n/locales/*.json`).
2. Trocar `CAREERS_CONSENT_VERSION` em `src/config/careerOptions.ts` pela versão aprovada.
3. Módulo `hr_external_form` instalado no Odoo e a URL do endpoint em `VITE_CAREERS_ENDPOINT` na Vercel.
4. Incluir `https://www.multtiplus.com.br/trabalhe-conosco` em `public/sitemap.xml`.
5. Novo deploy (as variáveis entram no build).

### Envio ao Odoo

O navegador envia direto ao Odoo um `POST` `multipart/form-data` (por causa do arquivo), como o
formulário de contato faz com o CRM. Sem caminho alternativo: se o envio falhar, a pessoa vê o
erro e tenta de novo; o currículo nunca vai por WhatsApp nem por e-mail.

Do lado do Odoo quem recebe é o módulo **`hr_external_form`** (repositório `multtiplus_20`),
formulário **"Site Multtiplus - Trabalhe conosco"**, em Recrutamento > Configuração > Formulários
externos. Ele cria o candidato no "Banco de talentos" com o currículo anexado. A URL do endpoint
(`https://<odoo>/hr/external-form/<chave>`) vai em `VITE_CAREERS_ENDPOINT`.

| Campo | Sempre vem | Observação |
|---|---|---|
| `nome`, `email` | sim | obrigatórios |
| `area`, `forma_trabalho` | sim | obrigatórios; chaves fixas, ver abaixo |
| `nivel` | sim (pode vir vazio) | chave fixa |
| `telefone`, `cidade`, `linkedin`, `mensagem` | sim (podem vir vazios) | texto livre |
| `curriculo` | sim | arquivo PDF ou DOCX, até 5 MB (o site confere antes de enviar; o Odoo deve conferir de novo) |
| `aceite_privacidade` | sim | sempre `true`: o botão só habilita com a caixa marcada |
| `aceite_privacidade_em` | sim | ISO 8601 UTC, momento do envio |
| `aceite_privacidade_versao` | sim | versão do texto aceito (`CAREERS_CONSENT_VERSION`) |
| `idioma` | sim | `pt-BR`, `en` ou `es` |
| `pagina` | sim | endereço da página |
| `hp` | sim | campo isca: vazio para pessoas |

Chaves fixas (iguais em qualquer idioma; o de/para no Odoo troca pelo rótulo em português):

- `area`: `odoo`, `development`, `data_ai`, `projects`, `sales`, `other`
- `forma_trabalho`: `clt`, `pj_freelancer`, `internship`
- `nivel`: `junior`, `mid`, `senior`

Respostas esperadas, iguais às do formulário de contato: 201 criado, 200 campo isca (nada criado),
422 recusado, 400/403/404 corpo inválido, origem não permitida ou chave inválida. Qualquer código
fora de 2xx mostra a mensagem de erro na tela.
