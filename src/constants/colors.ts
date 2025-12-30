/**
 * COLOR CONSTANTS - Centralized color palette
 *
 * WHY use constants for colors?
 * 1. Consistency - Same colors used throughout the app
 * 2. Easy theming - Change one value, updates everywhere
 * 3. Maintainability - Don't repeat '#3B82F6' in 20 files
 * 4. Type safety - Autocomplete for color names
 */

/**
 * LEARNING: const vs let vs var
 * - const: Cannot be reassigned (use 99% of the time)
 * - let: Can be reassigned (use for counters, temporary variables)
 * - var: Old JavaScript (DON'T USE - has scoping issues)
 *
 * Example:
 * const name = 'John';  // Cannot do: name = 'Jane' (error!)
 * let count = 0;        // Can do: count = 1 (allowed)
 */

/**
 * LEARNING: Object literal
 * Creating an object with key-value pairs
 * Syntax: { key: value, anotherKey: anotherValue }
 */
export const colors = {
  // Primary brand colors
  primary: '#3B82F6',      // Blue - for main actions (buttons, links)
  primaryDark: '#2563EB',  // Darker blue - for pressed states

  // Background colors
  background: '#F9FAFB',   // Light gray - main app background
  cardBackground: '#FFFFFF', // White - for cards, containers

  // Text colors
  textPrimary: '#111827',  // Almost black - main text
  textSecondary: '#6B7280', // Gray - secondary text, placeholders
  textLight: '#9CA3AF',    // Light gray - timestamps, hints

  // Category colors (we'll use these in later phases)
  categoryPersonal: '#8B5CF6', // Purple
  categoryWork: '#EF4444',     // Red
  categoryIdeas: '#F59E0B',    // Orange
  categoryTodo: '#10B981',     // Green

  // Utility colors
  border: '#E5E7EB',       // Light gray - borders, dividers
  error: '#DC2626',        // Red - error messages
  success: '#059669',      // Green - success messages

  // Interactive states
  pressedOverlay: 'rgba(0, 0, 0, 0.1)', // Semi-transparent black for pressed state
};

/**
 * LEARNING: Why 'export'?
 * - Makes this object available to other files
 * - Other files import like: import { colors } from '../constants/colors'
 * - Then use like: backgroundColor: colors.primary
 */

/**
 * LEARNING: Hex color codes
 * - '#3B82F6' represents RGB color (Red, Green, Blue)
 * - # = hex notation
 * - 3B = Red value (0-FF)
 * - 82 = Green value (0-FF)
 * - F6 = Blue value (0-FF)
 * - rgba(0, 0, 0, 0.1) = Red, Green, Blue, Alpha (transparency)
 */

/**
 * TypeScript TIP:
 * Because we used 'const', TypeScript knows this object won't change
 * You'll get autocomplete when typing: colors. (try it!)
 */
