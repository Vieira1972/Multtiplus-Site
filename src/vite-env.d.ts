/// <reference types="vite/client" />

interface ImportMetaEnv {
    /** URL of the Odoo controller that creates the crm.lead. Empty = WhatsApp only. */
    readonly VITE_LEAD_ENDPOINT?: string;
    /** Customer portal of the Multtiplus Odoo. Default: https://multtiplus.odoo.com/my */
    readonly VITE_CUSTOMER_PORTAL_URL?: string;
    /** "true" shows the /trabalhe-conosco page and its links. Anything else hides them. */
    readonly VITE_CAREERS_ENABLED?: string;
    /** URL of the Odoo endpoint that creates the applicant with the CV. Empty = form cannot send. */
    readonly VITE_CAREERS_ENDPOINT?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
