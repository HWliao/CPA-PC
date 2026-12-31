import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };
const svg = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

export function IconChevronRight({ size = 20, ...props }: IconProps) {
  return (
    <svg {...svg} width={size} height={size} {...props}>
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function IconMoreVertical({ size = 20, ...props }: IconProps) {
  return (
    <svg {...svg} width={size} height={size} {...props}>
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="5" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="19" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconChartLine({ size = 20, ...props }: IconProps) {
  return (
    <svg {...svg} width={size} height={size} {...props}>
      <path d="M3 3v18h18" />
      <path d="m7 16 4-5 4 3 5-8" />
    </svg>
  );
}

export function IconTrendingUp({ size = 20, ...props }: IconProps) {
  return (
    <svg {...svg} width={size} height={size} {...props}>
      <path d="m3 17 6-6 4 4 8-8" />
      <path d="M14 7h7v7" />
    </svg>
  );
}

export function IconCrosshair({ size = 20, ...props }: IconProps) {
  return (
    <svg {...svg} width={size} height={size} {...props}>
      <circle cx="12" cy="12" r="8" />
      <path d="M22 12h-4M6 12H2M12 6V2M12 22v-4" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}
