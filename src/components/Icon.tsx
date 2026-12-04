import type { SVGProps } from 'react'

export type IconName =
  | 'arrow-up-right'
  | 'arrow-down'
  | 'arrow-left'
  | 'arrow-right'
  | 'check'
  | 'sparkle'
  | 'plus'
  | 'minus'
  | 'close'
  | 'menu'
  | 'expand'
  | 'code'
  | 'external'
  | 'monitor'
  | 'smartphone'
  | 'sliders'
  | 'layers'
  | 'message'
  | 'award'
  | 'search-empty'

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName
  size?: number
}

/**
 * Consistent 1.75px-stroke vector icon set replacing Unicode glyph fallbacks.
 */
export default function Icon({ name, size = 16, className = '', ...props }: IconProps) {
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.85,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    className: `ui-icon ${className}`.trim(),
    ...props,
  }

  switch (name) {
    case 'arrow-up-right':
      return <svg {...shared}><path d="M7 17L17 7" /><path d="M8 7h9v9" /></svg>
    case 'arrow-down':
      return <svg {...shared}><path d="M12 5v14" /><path d="M19 12l-7 7-7-7" /></svg>
    case 'arrow-left':
      return <svg {...shared}><path d="M19 12H5" /><path d="M12 19l-7-7 7-7" /></svg>
    case 'arrow-right':
      return <svg {...shared}><path d="M5 12h14" /><path d="M12 5l7 7-7 7" /></svg>
    case 'check':
      return <svg {...shared}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
    case 'sparkle':
      return (
        <svg {...shared}>
          <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" />
        </svg>
      )
    case 'plus':
      return <svg {...shared}><path d="M12 5v14" /><path d="M5 12h14" /></svg>
    case 'minus':
      return <svg {...shared}><path d="M5 12h14" /></svg>
    case 'close':
      return <svg {...shared}><path d="M18 6L6 18" /><path d="M6 6l12 12" /></svg>
    case 'menu':
      return <svg {...shared}><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></svg>
    case 'expand':
      return (
        <svg {...shared}>
          <path d="M15 3h6v6" />
          <path d="M9 21H3v-6" />
          <path d="M21 3l-7 7" />
          <path d="M3 21l7-7" />
        </svg>
      )
    case 'code':
      return (
        <svg {...shared}>
          <path d="M8 7l-5 5 5 5" />
          <path d="M16 7l5 5-5 5" />
          <path d="M13.5 5l-3 14" />
        </svg>
      )
    case 'external':
      return (
        <svg {...shared}>
          <path d="M14 4h6v6" />
          <path d="M10 14L20 4" />
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        </svg>
      )
    case 'monitor':
      return (
        <svg {...shared}>
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M8 20h8" />
          <path d="M12 16v4" />
        </svg>
      )
    case 'smartphone':
      return (
        <svg {...shared}>
          <rect x="6" y="3" width="12" height="18" rx="2" />
          <path d="M12 17h.01" />
        </svg>
      )
    case 'sliders':
      return (
        <svg {...shared}>
          <path d="M4 21v-7" /><path d="M4 10V3" />
          <path d="M12 21v-9" /><path d="M12 8V3" />
          <path d="M20 21v-5" /><path d="M20 12V3" />
          <path d="M2 14h4" /><path d="M10 8h4" /><path d="M18 16h4" />
        </svg>
      )
    case 'layers':
      return (
        <svg {...shared}>
          <path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z" />
          <path d="M3 12l9 4.5 9-4.5" />
          <path d="M3 16.5L12 21l9-4.5" />
        </svg>
      )
    case 'message':
      return (
        <svg {...shared}>
          <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.5 0-2.9-.38-4.12-1.05L3 20l1.14-4.73A8.46 8.46 0 0 1 4 11.5 8.5 8.5 0 1 1 21 11.5z" />
        </svg>
      )
    case 'award':
      return (
        <svg {...shared}>
          <circle cx="12" cy="8.5" r="5.5" />
          <path d="M8.5 13.5L7 21l5-2.5L17 21l-1.5-7.5" />
        </svg>
      )
    case 'search-empty':
      return (
        <svg {...shared}>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
          <path d="M8.5 11h5" />
        </svg>
      )
  }
}
