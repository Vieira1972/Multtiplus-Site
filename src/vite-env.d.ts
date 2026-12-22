/// <reference types="vite/client" />

interface ImportMetaEnv {
    /** URL of the Odoo controller that creates the crm.lead. Empty = WhatsApp only. */
    readonly VITE_LEAD_ENDPOINT?: string;
    /** Customer portal of the Multtiplus Odoo. Default: https://multtiplus.odoo.com/my */
    readonly VITE_CUSTOMER_PORTAL_URL?: string;
    /** Ticket form of the Odoo Helpdesk team. Empty = the "Abrir chamado" links are hidden. */
    readonly VITE_SUPPORT_TICKET_URL?: string;
    /** Support e-mail (alias of the Helpdesk team). Empty = it is hidden. */
    readonly VITE_SUPPORT_EMAIL?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
