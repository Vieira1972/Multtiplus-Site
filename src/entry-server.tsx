/* eslint-disable react-refresh/only-export-components -- arquivo só do build, sem recarga rápida */
// Usado só no build (scripts/prerender.mjs): gera o HTML pronto de cada página, para
// buscadores e pré-visualizações de links (WhatsApp, LinkedIn) lerem o conteúdo sem
// precisar rodar JavaScript. No navegador, o React monta a página normalmente por cima.
import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';
import { I18nProvider } from './i18n';
import { PAGES, metaDaPagina, urlCanonica } from './seo';

export { PAGES, metaDaPagina, urlCanonica };

export async function render(url: string): Promise<string> {
    const { prelude } = await prerender(
        <StrictMode>
            <I18nProvider>
                <StaticRouter location={url}>
                    <AppShell />
                </StaticRouter>
            </I18nProvider>
        </StrictMode>,
    );
    return new Response(prelude).text();
}
