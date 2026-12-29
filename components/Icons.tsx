import type { ReactNode, SVGProps } from 'react';

/** Line icon set drawn on a 24px grid with a 1.6 stroke. */
const paths = {
  arrow: <path d="M4 12h15M13 6l6 6-6 6" />,
  arrowUp: <path d="M7 17L17 7M8 7h9v9" />,
  top: <path d="M12 20V5M6 11l6-6 6 6" />,
  chev: <path d="M6 9l6 6 6-6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="M4.5 12.5l4.5 4.5L19.5 6.5" />,
  plane: (
    <path d="M21.5 2.5L2.5 10l7 3 3 7 9-17.5zM9.5 13L21.5 2.5" />
  ),
  jet: (
    <path d="M10.5 13.5L3 11l1.5-1.5 7 .5L16 5.5c1.2-1.2 3.4-1.9 4.2-1.1.8.8.1 3-1.1 4.2L14.5 13l.5 7L13.5 21.5l-3-8zM6.5 15.5l2 2" />
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.5 4 5.6 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.6-4-9s1.4-6.5 4-9z" />
    </>
  ),
  radar: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 12l6.4-6.4" />
      <circle cx="12" cy="12" r="0.6" fill="currentColor" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 7.5l8.5 6 8.5-6" />
    </>
  ),
  spark: (
    <path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9L12 3zM19 16l.7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16z" />
  ),
  cpu: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2.5" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
      <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
    </>
  ),
  cart: (
    <>
      <path d="M3 4h2.5l2.4 11.2a1.8 1.8 0 0 0 1.8 1.4h7.9a1.8 1.8 0 0 0 1.7-1.3L21 8H6.4" />
      <circle cx="10" cy="20" r="1.3" />
      <circle cx="17.5" cy="20" r="1.3" />
    </>
  ),
  layers: (
    <path d="M12 3l9 5-9 5-9-5 9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5" />
  ),
  bolt: <path d="M13 2L4.5 13.5H11l-1 8.5L18.5 10.5H12L13 2z" />,
  shield: (
    <>
      <path d="M12 3l7.5 3v5.5c0 4.6-3 8.2-7.5 9.5-4.5-1.3-7.5-4.9-7.5-9.5V6L12 3z" />
      <path d="M8.8 12l2.3 2.3 4.2-4.6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.2l3.3 2" />
    </>
  ),
  chart: <path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6M20 16V6" />,
  trend: <path d="M3 17l6-6 4 4 8-8M15 7h6v6" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8.5" r="3.5" />
      <path d="M2.5 20c.6-3.6 3.1-5.5 6.5-5.5s5.9 1.9 6.5 5.5M16 5.2a3.5 3.5 0 0 1 0 6.6M18.2 14.8c1.9.7 3 2.4 3.3 5.2" />
    </>
  ),
  doc: (
    <>
      <path d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
  bell: (
    <path d="M6 10a6 6 0 0 1 12 0c0 5 2 6.5 2 6.5H4S6 15 6 10zM10 20a2 2 0 0 0 4 0" />
  ),
  cloud: (
    <path d="M7.5 19a4.5 4.5 0 0 1-.6-8.96A5.5 5.5 0 0 1 17.6 9.1 4.5 4.5 0 0 1 17 19H7.5z" />
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="18.5" r="2.5" />
      <circle cx="18" cy="5.5" r="2.5" />
      <path d="M8.5 18.5H14a3.5 3.5 0 0 0 0-7h-4a3.5 3.5 0 0 1 0-7h5.5" />
    </>
  ),
  box: (
    <path d="M12 3l8.5 4.5v9L12 21l-8.5-4.5v-9L12 3zM3.5 7.5L12 12l8.5-4.5M12 12v9" />
  ),
  tag: (
    <>
      <path d="M3 12.6V4.5A1.5 1.5 0 0 1 4.5 3h8.1a2 2 0 0 1 1.4.6l6.4 6.4a2 2 0 0 1 0 2.8l-7.6 7.6a2 2 0 0 1-2.8 0L3.6 14a2 2 0 0 1-.6-1.4z" />
      <circle cx="8" cy="8" r="1.4" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <circle cx="8.5" cy="9.5" r="1.7" />
      <path d="M3.5 17.5l5-5 4 4 3-3 5 5" />
    </>
  ),
  text: <path d="M5 6h14M5 6v2M19 6v2M12 6v13M9 19h6" />,
  grid: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.8" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.8" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.8" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.8" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21.5s7-6.2 7-11.5a7 7 0 1 0-14 0c0 5.3 7 11.5 7 11.5z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  flow: (
    <>
      <rect x="3" y="4" width="7" height="5" rx="1.5" />
      <rect x="14" y="9.5" width="7" height="5" rx="1.5" />
      <rect x="3" y="15" width="7" height="5" rx="1.5" />
      <path d="M10 6.5h2.5v11H10M12.5 12H14" />
    </>
  ),
  agent: (
    <>
      <rect x="5" y="7" width="14" height="10" rx="3" />
      <path d="M12 3.5V7M9 21h6M12 17v4" />
      <circle cx="9.5" cy="12" r="1" fill="currentColor" />
      <circle cx="14.5" cy="12" r="1" fill="currentColor" />
    </>
  ),
  code: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />,
  rocket: (
    <path d="M12 15l-3-3c1-4.5 4-8.5 10-9-.5 6-4.500 9-9 10zM9 12l-4 .5L3 15l4 .5M12 15l-.5 4L14 21l.5-4M14.500 8.500a1.2 1.2 0 1 0 2 2 1.2 1.2 0 0 0-2-2zM5.500 18.500L3 21" />
  ),
  gauge: (
    <>
      <path d="M4 17a8.5 8.5 0 1 1 16 0" />
      <path d="M12 16l4-5.5" />
      <circle cx="12" cy="16" r="1.3" fill="currentColor" />
    </>
  ),
  handshake: (
    <path d="M3 8l3.500-2 4 1.500L13 6l4.500 1.500L21 6v8l-3 1.500-4.500 4-2-1.200-2 .7-5-4.500L3 15V8zM10.500 7.500L8 11c1.500 1 3 .7 4-.5l1-1 5 5" />
  ),
  linkedin: (
    <path
      stroke="none"
      fill="currentColor"
      d="M5.2 3.5a2.200 2.200 0 1 1 0 4.400 2.200 2.200 0 0 1 0-4.400zM3.300 9.500h3.800V21H3.300V9.500zM9.500 9.500h3.600v1.600h.1c.5-1 1.800-1.900 3.700-1.900 3.900 0 4.600 2.500 4.600 5.700V21h-3.800v-5.400c0-1.300 0-3-1.800-3s-2.100 1.400-2.100 2.900V21H9.500V9.500z"
    />
  ),
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof paths;

type IconProps = { name: IconName } & Omit<SVGProps<SVGSVGElement>, 'name'>;

export function Icon({ name, ...rest }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
