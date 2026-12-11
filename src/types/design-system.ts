/**
 * Design System Type Definitions
 *
 * TypeScript types for design system tokens to ensure type safety
 * across components and utilities.
 */

// Color Names
export type ColorName = 'cream' | 'charcoal' | 'brown' | 'stone';

// Font Family Names
export type FontFamily = 'serif' | 'sans';

// Spacing Scale
export type SpacingScale =
  | 'xs'
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl'
  | '2xl'
  | '3xl'
  | '4xl'
  | '5xl'
  | '6xl'
  | '7xl'
  | '8xl';

// Border Radius
export type BorderRadius = 'none' | 'sm' | 'md';

// Typography Styles
export type TypographyStyle =
  | 'display'
  | 'headingXl'
  | 'headingLg'
  | 'headingMd'
  | 'headingSm'
  | 'bodyLg'
  | 'body'
  | 'bodySm'
  | 'caption'
  | 'code';

// Transition Timing
export type TransitionTiming = 'subtle' | 'fast';

// Border Colors
export type BorderColor = 'stone' | 'charcoal' | 'brown';

// Z-Index Scale
export type ZIndex = 'base' | 'dropdown' | 'sticky' | 'header' | 'modal' | 'tooltip';

// Work Experience Type
export interface WorkExperience {
  id: number;
  title: string;
  date: string;
  company: string;
  description: string[];
  links?: {
    github?: string;
    demo?: string;
  };
  clients?: {
    name: string;
    links?: {
      github?: string;
      demo?: string;
    };
  }[];
}

// Breakpoint Names
export type Breakpoint = 'sm' | 'md' | 'lg' | 'xl' | '2xl';

// Typography Token Interface
export interface TypographyToken {
  fontSize: string;
  lineHeight: string;
  letterSpacing: string;
  fontWeight: number;
}

// Spacing Token Interface
export interface SpacingToken {
  paddingTop: string;
  paddingBottom: string;
}

// Design System Configuration Interface
export interface DesignSystemConfig {
  colors: Record<ColorName, string>;
  fonts: Record<FontFamily, string>;
  spacing: Record<SpacingScale, string>;
  borderRadius: Record<BorderRadius, string>;
  typography: Record<TypographyStyle, TypographyToken>;
  transitions: Record<TransitionTiming, string>;
  sectionSpacing: {
    default: SpacingToken;
    small: SpacingToken;
  };
  borderWidth: {
    fine: string;
  };
  zIndex: Record<ZIndex, number>;
  breakpoints: Record<Breakpoint, string>;
}
