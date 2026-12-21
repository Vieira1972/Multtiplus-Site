/// <reference types="vite/client" />

interface ImportMetaEnv {
    /** URL of the Odoo controller that creates the crm.lead. Empty = WhatsApp only. */
    readonly VITE_LEAD_ENDPOINT?: string;
    /** Customer portal of the Multtiplus Odoo. Default: https://multtiplus.odoo.com/my */
    readonly VITE_CUSTOMER_PORTAL_URL?: string;
    /** Job page of the Odoo (e.g. https://multtiplus.odoo.com/jobs). Empty = the "Trabalhe conosco" link is hidden. */
    readonly VITE_CAREERS_URL?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
