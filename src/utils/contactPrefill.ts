// Evento usado para levar o visitante de um card de serviço ao formulário de contato
// já com o serviço escrito na mensagem.
export const CONTACT_PREFILL_EVENT = 'multtiplus:contact-prefill';

export type ContactPrefillDetail = { message: string };
