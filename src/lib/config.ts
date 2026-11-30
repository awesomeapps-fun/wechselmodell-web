/** Formular-Adresse der Brevo-Warteliste; leer, solange es kein Konto gibt. */
export const BREVO_FORM_URL: string = (import.meta.env.PUBLIC_BREVO_FORM_URL ?? "").trim();

/** Token von Cloudflare Web Analytics; leer = keine Messung. */
export const CF_BEACON_TOKEN: string = (import.meta.env.PUBLIC_CF_BEACON_TOKEN ?? "").trim();

export const SITE_NAME = "Nightshare";
export const PUBLISHER = { name: "Awesome Apps", url: "https://awesomeapps.fun" };
