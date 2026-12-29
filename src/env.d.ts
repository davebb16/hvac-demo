interface ImportMetaEnv {
  /** POST endpoint that receives lead form JSON (CRM webhook, Formspree, etc.) */
  readonly VITE_LEAD_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
