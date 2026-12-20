/// <reference types="vite/client" />


interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  /** Telegram bot username (without @) used for the t.me deep link. */
  readonly VITE_TELEGRAM_BOT_USERNAME?: string;
}
