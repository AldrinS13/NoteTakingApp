/**
 * SEARCHBAR COMPONENT - Reusable search input
 *
 * LEARNING: Controlled input component
 * - Takes value and onChangeText as props
 * - Parent component manages the state
 * - Reusable across the app
 *
 * PHASE 6: Building search functionality
 * - Real-time search as you type
 * - Clear button to reset search
 * - Placeholder text for UX
 */

import React from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

/**
 * LEARNING: Component Props Interface
 * - Defines what props this component accepts
 * - value: Current search text (from parent state)
 * - onChangeText: Function to update search text
 * - placeholder: Optional hint text
 *
 * WHY controlled component?
 * - Parent controls the value
 * - Parent can reset, validate, or transform input
 * - Single source of truth
 */
interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

/**
 * SearchBar Component
 *
 * @param value - Current search query
 * @param onChangeText - Callback when text changes
 * @param placeholder - Placeholder text (default: "Search notes...")
 */
const SearchBar = ({ value, onChangeText, placeholder = 'Search notes...' }: SearchBarProps) => {
  /**
   * LEARNING: Default parameters
   * - placeholder = 'Search notes...'
   * - If parent doesn't provide placeholder, uses default
   * - Same as: const placeholder = props.placeholder || 'Search notes...';
   */

  /**
   * Handle clear button press
   * - Calls onChangeText with empty string
   * - Parent component updates state
   * - Input clears
   */
  const handleClear = () => {
    onChangeText('');
  };

  return (
    <View style={styles.container}>
      {/**
       * LEARNING: Search icon (emoji)
       * - Using 🔍 emoji as search icon
       * - Could replace with icon library later
       * - Simple and works cross-platform
       */}
      <Text style={styles.searchIcon}>🔍</Text>

      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textLight}
        autoCapitalize="none"
        autoCorrect={false}
      />
      {/**
       * LEARNING: TextInput props for search
       * - value: Controlled by parent state
       * - onChangeText: Updates parent state on every keystroke
       * - placeholder: Gray hint text
       * - placeholderTextColor: Color of placeholder
       * - autoCapitalize="none": Don't auto-capitalize (better for search)
       * - autoCorrect={false}: Don't auto-correct search queries
       *
       * WHY autoCapitalize="none"?
       * - Search should be case-insensitive
       * - Don't want to capitalize user's search
       * - Better search UX
       *
       * WHY autoCorrect={false}?
       * - User searching for specific terms
       * - Don't change what they're searching for
       * - Prevents frustrating autocorrect
       */}

      {/**
       * LEARNING: Conditional rendering - Clear button
       * - Only show if there's text to clear
       * - {value.length > 0 && <Component />}
       * - If value is empty, button hidden
       * - Better UX (no useless button)
       */}
      {value.length > 0 && (
        <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
          <Text style={styles.clearIcon}>✕</Text>
          {/**
           * LEARNING: Clear button (X icon)
           * - ✕ emoji as close icon
           * - Only visible when there's text
           * - Tapping clears the search
           * - Common pattern in search UIs
           */}
        </TouchableOpacity>
      )}
    </View>
  );
};

/**
 * STYLES
 */
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', // Horizontal layout: icon | input | clear
    alignItems: 'center', // Vertically center items
    backgroundColor: colors.cardBackground,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  /**
   * LEARNING: flexDirection: 'row'
   * - Default in React Native is 'column' (vertical)
   * - 'row' makes children horizontal
   * - Perfect for: [icon] [input] [clear button]
   *
   * LEARNING: alignItems: 'center'
   * - In row layout, this centers vertically
   * - Keeps icon, input, and button aligned
   */

  searchIcon: {
    fontSize: 18,
    marginRight: 8, // Space between icon and input
  },

  input: {
    flex: 1, // Take remaining space
    fontSize: 16,
    color: colors.textPrimary,
    padding: 0, // Remove default padding
  },
  /**
   * LEARNING: flex: 1 on input
   * - Takes up all remaining space
   * - Icon and clear button stay fixed width
   * - Input expands to fill middle
   *
   * Layout calculation:
   * [Fixed: icon] [Flex: input grows] [Fixed: clear button]
   */

  clearButton: {
    padding: 4, // Touchable area (bigger than icon)
    marginLeft: 8, // Space from input
  },
  /**
   * LEARNING: Touchable padding
   * - padding: 4 makes button easier to tap
   * - Icon is small, but touchable area is bigger
   * - Better mobile UX (44x44 minimum touch target recommended)
   */

  clearIcon: {
    fontSize: 18,
    color: colors.textSecondary,
  },
});

export default SearchBar;

/**
 * PHASE 6 KEY CONCEPTS - SearchBar Component
 *
 * 1. Controlled Component Pattern:
 *    - Parent manages state
 *    - Component receives value and onChange
 *    - Reusable, testable, predictable
 *
 * 2. Conditional Rendering:
 *    - {condition && <Component />}
 *    - Show clear button only when needed
 *    - Better UX
 *
 * 3. Default Props:
 *    - placeholder = 'Search notes...'
 *    - Fallback values if parent doesn't provide
 *
 * 4. Flex Layout:
 *    - flexDirection: 'row' for horizontal
 *    - flex: 1 to fill remaining space
 *    - alignItems: 'center' for vertical alignment
 *
 * USAGE IN PARENT:
 * ```typescript
 * const [searchQuery, setSearchQuery] = useState('');
 *
 * <SearchBar
 *   value={searchQuery}
 *   onChangeText={setSearchQuery}
 *   placeholder="Search your notes..."
 * />
 * ```
 *
 * Flow:
 * 1. User types "h"
 * 2. onChangeText("h") called
 * 3. Parent's setSearchQuery("h") updates state
 * 4. Component re-renders with value="h"
 * 5. Input shows "h"
 * 6. Clear button appears
 * 7. User taps clear
 * 8. handleClear() calls onChangeText("")
 * 9. Parent's state clears
 * 10. Input clears, clear button hides
 */
