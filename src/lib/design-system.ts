/**
 * Design System Tokens
 *
 * Centralized design tokens for the editorial minimal design system.
 * Use these constants throughout the application to maintain consistency.
 */

// Color Palette
export const colors = {
  cream: '#F3EFE7',
  charcoal: '#292824',
  brown: '#A18B75',
  stone: '#DED6C9',
} as const;

// Font Families
export const fonts = {
  serif: 'var(--font-dm-serif-display)',
  sans: 'var(--font-poppins)',
} as const;

// Spacing Scale (in rem)
export const spacing = {
  xs: '0.5rem',
  sm: '0.75rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '3rem',
  '3xl': '4rem',
  '4xl': '6rem',
  '5xl': '8rem',
  '6xl': '10rem',
  '7xl': '12rem',
  '8xl': '16rem',
} as const;

// Border Radius
export const borderRadius = {
  none: '0',
  sm: '2px',
  md: '4px',
} as const;

// Typography Scale
export const typography = {
  display: {
    fontSize: 'clamp(2.5rem, 5vw, 4rem)',
    lineHeight: '1.1',
    letterSpacing: '-0.02em',
    fontWeight: 400,
  },
  headingXl: {
    fontSize: 'clamp(2.5rem, 5vw, 4rem)',
    lineHeight: '1.15',
    letterSpacing: '-0.01em',
    fontWeight: 500,
  },
  headingLg: {
    fontSize: 'clamp(2rem, 4vw, 3rem)',
    lineHeight: '1.2',
    letterSpacing: '-0.01em',
    fontWeight: 500,
  },
  headingMd: {
    fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
    lineHeight: '1.3',
    letterSpacing: '-0.005em',
    fontWeight: 600,
  },
  headingSm: {
    fontSize: '1rem',
    lineHeight: '1.4',
    letterSpacing: '0',
    fontWeight: 600,
  },
  bodyLg: {
    fontSize: '1.125rem',
    lineHeight: '1.7',
    letterSpacing: '0.005em',
    fontWeight: 400,
  },
  body: {
    fontSize: '1rem',
    lineHeight: '1.65',
    letterSpacing: '0.005em',
    fontWeight: 400,
  },
  bodySm: {
    fontSize: '0.875rem',
    lineHeight: '1.6',
    letterSpacing: '0.01em',
    fontWeight: 400,
  },
  caption: {
    fontSize: '0.75rem',
    lineHeight: '1.5',
    letterSpacing: '0.05em',
    fontWeight: 400,
  },
  code: {
    fontSize: '0.875rem',
    lineHeight: '1.6',
    letterSpacing: '0',
    fontWeight: 400,
  },
} as const;

// Transition Timing
export const transitions = {
  subtle: '0.5s cubic-bezier(0.4, 0, 0.2, 1)',
  fast: '0.3s cubic-bezier(0.4, 0, 0.2, 1)',
} as const;

// Section Spacing
export const sectionSpacing = {
  default: {
    paddingTop: spacing['6xl'],
    paddingBottom: spacing['6xl'],
  },
  small: {
    paddingTop: spacing['4xl'],
    paddingBottom: spacing['4xl'],
  },
} as const;

// Border Width
export const borderWidth = {
  fine: '1px',
} as const;

// Z-Index Scale
export const zIndex = {
  base: 0,
  dropdown: 10,
  sticky: 20,
  header: 30,
  modal: 40,
  tooltip: 50,
} as const;

// Breakpoints (for reference - Tailwind handles these)
export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;
