export type PartnerLogo = {
  name: string;
  href: string;
  src?: string;
  /** Single-colour mark: flattened to white so it reads on the dark background. */
  mono?: boolean;
};

/** Order: ERP.aero → Volza → ImportYeti → AWS → complementary ecosystem brands */
export const partnerLogos: PartnerLogo[] = [
  {
    name: 'ERP.aero',
    href: 'https://erp.aero/',
    src: '/assets/logos/ERP-aero-logo-white.svg',
  },
  {
    name: 'Volza',
    href: 'https://www.volza.com/',
    src: '/assets/logos/partners/volza.svg',
  },
  {
    name: 'ImportYeti',
    href: 'https://www.importyeti.com/',
  },
  {
    name: 'AWS',
    href: 'https://aws.amazon.com/',
    src: '/assets/logos/partners/aws.svg',
    mono: true,
  },
  {
    name: 'ImportGenius',
    href: 'https://www.importgenius.com/',
    src: '/assets/logos/partners/importgenius.svg',
  },
  {
    name: 'ILS',
    href: 'https://www.ilsmart.com/',
    src: '/assets/logos/partners/ils.svg',
  },
  {
    name: 'PartsBase',
    href: 'https://www.partsbase.com/',
    src: '/assets/logos/partners/partsbase.svg',
  },
  {
    name: 'Google Cloud',
    href: 'https://cloud.google.com/',
    src: '/assets/logos/partners/googlecloud.svg',
    mono: true,
  },
  {
    name: 'Microsoft Azure',
    href: 'https://azure.microsoft.com/',
    src: '/assets/logos/partners/microsoftazure.svg',
    mono: true,
  },
  {
    name: 'OpenAI',
    href: 'https://openai.com/',
    src: '/assets/logos/partners/openai.svg',
    mono: true,
  },
];
