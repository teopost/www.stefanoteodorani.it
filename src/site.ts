// Impostazioni generali del blog: si modificano solo qui.
export const THEMES = ['minimale', 'editoriale', 'terminale', 'bash', 'vetrina', 'laterale', 'manifesto', 'quaderno'] as const;

export const SITE = {
  // Uno dei temi elencati sopra.
  theme: 'bash' as (typeof THEMES)[number],
  url: 'https://www.stefanoteodorani.it',
  title: 'Stefano Teodorani',
  description: 'DBA, Programmer, Linux Administrator and Opensource lover',
  lang: 'it',
  // Nome utente mostrato nel tema bash.
  user: 'teopost',
  links: [
    { label: 'GitHub', href: 'https://github.com/teopost' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/stefano-teodorani-58722b70/' },
    { label: 'Instagram', href: 'https://www.instagram.com/teopost' },
    { label: 'Twitter', href: 'https://twitter.com/teopost' },
    { label: 'Facebook', href: 'https://www.facebook.com/steodorani' },
    { label: 'My Dog', href: 'http://teopost.github.io/ulisse' },
  ],
};
