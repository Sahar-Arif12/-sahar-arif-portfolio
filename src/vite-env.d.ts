/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_ORIGIN?: string;
  /** GitHub project pages: `/repo-name/` (leading and trailing slashes). Default `/` */
  readonly VITE_BASE_PATH?: string;
  readonly VITE_PLAUSIBLE_DOMAIN?: string;
  /** Filename inside `public/` (served at `/filename`). Example: Sahar-Arif-Resume.pdf */
  readonly VITE_RESUME_FILENAME?: string;
  /** Optional download-as name for browsers */
  readonly VITE_RESUME_DOWNLOAD_AS?: string;
}
