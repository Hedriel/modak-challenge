/**
 * Application Constants
 * Centralized configuration values for the app
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: "https://dummyjson.com",
  TIMEOUT: 10000, // 10 seconds
} as const;

// Search Configuration - Not needed for local search

// UI Configuration
export const UI_CONFIG = {
  BOTTOM_SHEET: {
    SNAP_POINTS: ["90%"],
    ANIMATION_DELAY: 50, // milliseconds
  },
  SKELETON: {
    ITEMS_COUNT: 5,
  },
} as const;

// Colors
export const COLORS = {
  PRIMARY: "#006a61",
  SECONDARY: "#f2f7f6",
  WHITE: "#ffffff",
  BLACK: "#000000",
  GRAY: {
    LIGHT: "#f8f9fa",
    MEDIUM: "#6c757d",
    DARK: "#333333",
  },
  ERROR: "#e74c3c",
  SUCCESS: "#28a745",
  WARNING: "#ffc107",
  INFO: "#17a2b8",
} as const;

// Typography
export const TYPOGRAPHY = {
  SIZES: {
    SMALL: 14,
    MEDIUM: 16,
    LARGE: 18,
    XLARGE: 20,
    XXLARGE: 24,
  },
  WEIGHTS: {
    NORMAL: "400",
    MEDIUM: "500",
    SEMIBOLD: "600",
    BOLD: "700",
  },
} as const;

// Spacing
export const SPACING = {
  XS: 4,
  SM: 8,
  MD: 16,
  LG: 24,
  XL: 32,
  XXL: 40,
} as const;

// Border Radius
export const BORDER_RADIUS = {
  SM: 4,
  MD: 8,
  LG: 16,
  XL: 20,
} as const;
