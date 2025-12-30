/**
 * NOTECARD COMPONENT - Reusable note display card
 *
 * LEARNING: What is a component?
 * - A component is a reusable piece of UI
 * - Think of it like a LEGO block - you can use it multiple times
 * - Each NoteCard displays one note's information
 * - We'll use this component in our notes list
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Note } from '../types';
import { colors } from '../constants/colors';
import { formatDate, truncateText } from '../utils/helpers';

/**
 * LEARNING: Import statements
 * - 'import' brings in code from other files
 * - React is needed for JSX (the HTML-like syntax)
 * - View, Text = React Native components (like div, span in HTML)
 * - StyleSheet = Creates optimized styles
 * - TouchableOpacity = Pressable button with fade effect
 */

/**
 * LEARNING: TypeScript Interface for Props
 *
 * Props = Properties passed to a component (like function parameters)
 * This interface defines what data NoteCard expects to receive
 *
 * PHASE 3 UPDATE: Added onDelete prop for delete functionality
 */
interface NoteCardProps {
  /**
   * note: The note data to display
   * - Type: Note (our interface from types/index.ts)
   * - Contains: id, title, content, category, dates
   */
  note: Note;

  /**
   * onPress: Function to call when card is tapped
   * - Type: function that takes no parameters, returns nothing
   * - WHY?: Parent component decides what happens on tap
   *   (maybe navigate to edit screen, maybe show details)
   * - This is called a "callback function"
   */
  onPress: () => void;

  /**
   * onDelete: Function to call when delete button is pressed
   * - Type: function that takes no parameters, returns nothing
   * - WHY?: Parent (HomeScreen) handles the actual deletion
   * - NoteCard just provides the UI (delete button)
   * - Separation of concerns: UI vs logic
   */
  onDelete: () => void;
}

/**
 * LEARNING: Arrow function syntax for void (no return)
 * () => void means:
 * - () = no parameters
 * - void = returns nothing (like pressing a button)
 *
 * Compare to:
 * (id: string) => Note would mean: takes string, returns Note object
 */

/**
 * THE COMPONENT - This is where we build the UI
 *
 * LEARNING: Functional Component
 * - Modern React uses functions, not classes
 * - Function receives 'props' and returns JSX (UI description)
 * - TypeScript checks that props match NoteCardProps interface
 *
 * PHASE 3 UPDATE: Now receives onDelete prop
 */
const NoteCard = ({ note, onPress, onDelete }: NoteCardProps) => {
  /**
   * LEARNING: Destructuring (PHASE 3 UPDATE)
   * Instead of:
   *   const NoteCard = (props: NoteCardProps) => {
   *     const note = props.note;
   *     const onPress = props.onPress;
   *     const onDelete = props.onDelete;
   *
   * We use destructuring:
   *   const NoteCard = ({ note, onPress, onDelete }: NoteCardProps) => {
   *
   * WHY? Cleaner, less repetitive, modern JavaScript
   */

  // Further destructuring note object for easier access
  const { title, content, category, createdAt } = note;

  /**
   * LEARNING: More destructuring!
   * Instead of: note.title, note.content, note.category, note.createdAt
   * We can now use: title, content, category, createdAt
   *
   * WHY? Less typing, cleaner code
   */

  /**
   * LEARNING: return statement
   * - Components must return JSX (what to display)
   * - JSX looks like HTML but it's JavaScript
   * - Must return ONE root element (here it's TouchableOpacity)
   */
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}>
      {/**
       * LEARNING: JSX Syntax
       * - Looks like HTML: <TouchableOpacity>...</TouchableOpacity>
       * - But it's JavaScript (converted by Babel)
       * - Must use {} for JavaScript expressions
       * - Must close all tags (<View></View> or <View />)
       *
       * TouchableOpacity:
       * - Makes the card tappable/pressable
       * - activeOpacity={0.7} makes it 70% opacity when pressed (PHASE 7 POLISH)
       * - onPress={onPress} calls our callback function when tapped
       *
       * LEARNING: activeOpacity for press feedback (PHASE 7)
       * - Default: activeOpacity={0.2} (too faint)
       * - 0.7: Nice visible feedback (30% fade)
       * - 1.0: No feedback (no opacity change)
       * - 0.5: Strong feedback (50% fade)
       * - Sweet spot: 0.6-0.8 for good UX
       *
       * WHY press feedback?
       * - User knows they tapped something
       * - Feels responsive and interactive
       * - Professional mobile UX
       * - Built into TouchableOpacity!
       */}

      {/* Header section with title and category */}
      <View style={styles.header}>
        {/**
         * LEARNING: Comments in JSX
         * - Normal // comments don't work inside JSX
         * - Must use {/* comment *\/} syntax
         * - WHY? JSX is converted to JavaScript function calls
         */}

        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {/**
         * LEARNING: Using variables in JSX
         * - {title} - Curly braces mean "evaluate this JavaScript"
         * - Displays the title variable inside the Text
         * - numberOfLines={1} - Truncates to 1 line with ellipsis
         */}

        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{category}</Text>
        </View>
      </View>

      {/* Content preview section */}
      <Text style={styles.content} numberOfLines={2}>
        {truncateText(content, 100)}
      </Text>
      {/**
       * LEARNING: Calling functions in JSX
       * - truncateText(content, 100) calls our helper function
       * - Limits content to 100 characters
       * - numberOfLines={2} limits to 2 lines visually
       * - Combined, they prevent overly long previews
       */}

      {/* Footer section with date and delete button */}
      <View style={styles.footer}>
        {/**
         * LEARNING: Footer layout (PHASE 3 NEW)
         * - Flexbox row layout
         * - Date on left, delete button on right
         * - justifyContent: 'space-between' pushes them apart
         */}

        {/* Date */}
        <Text style={styles.date}>{formatDate(createdAt)}</Text>
        {/**
         * LEARNING: Function composition
         * - formatDate() takes ISO string, returns readable date
         * - We defined this in utils/helpers.ts
         * - Displays like: 'Dec 30, 2025'
         */}

        {/* Delete button */}
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          activeOpacity={0.7}>
          {/**
           * LEARNING: Event propagation (PHASE 3 NEW)
           * - e.stopPropagation() prevents event bubbling
           * - Without it, tapping delete would ALSO trigger card's onPress
           * - Result: Would delete AND navigate to edit (bad UX!)
           *
           * How it works:
           * 1. User taps delete button
           * 2. TouchableOpacity captures tap event
           * 3. e.stopPropagation() stops event from bubbling up
           * 4. Parent TouchableOpacity (card) never gets the event
           * 5. Only onDelete is called, not onPress
           *
           * WHY arrow function with 'e' parameter?
           * - onPress gives us the event object 'e'
           * - We need it to call stopPropagation()
           * - Then we call the actual onDelete function
           */}
          <Text style={styles.deleteButtonText}>🗑️</Text>
          {/**
           * LEARNING: Using emojis as icons
           * - 🗑️ is the trash can emoji
           * - Simple alternative to icon libraries
           * - Good for learning projects
           * - Production apps use react-native-vector-icons
           */}
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

/**
 * STYLES - How components look
 *
 * LEARNING: StyleSheet.create()
 * - Similar to CSS but uses JavaScript objects
 * - Property names are camelCase: backgroundColor (not background-color)
 * - Values are strings or numbers
 * - WHY StyleSheet.create()? Performance, validation, autocomplete
 */
const styles = StyleSheet.create({
  /**
   * LEARNING: Object syntax
   * - Each style is a property: styleName
   * - Value is an object with CSS-like properties
   * - Separated by commas
   */
  card: {
    backgroundColor: colors.cardBackground, // White background
    padding: 16, // Space inside the card (all sides)
    borderRadius: 12, // Rounded corners
    marginBottom: 12, // Space below each card
    // Shadow for iOS (gives depth)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Shadow for Android (different property)
    elevation: 3,
  },
  /**
   * LEARNING: React Native styling differences from CSS
   * - No 'px' suffix - just numbers: padding: 16 (means 16 density-independent pixels)
   * - shadowColor, shadowOffset, etc. = iOS shadows
   * - elevation = Android shadow (one property instead of multiple)
   * - WHY different? iOS and Android handle shadows differently
   */

  header: {
    // LEARNING: Flexbox
    // React Native uses Flexbox for layout (same as web CSS flexbox)
    flexDirection: 'row', // Arrange children horizontally (default is column)
    justifyContent: 'space-between', // Space items apart (title left, badge right)
    alignItems: 'center', // Center items vertically
    marginBottom: 8, // Space below header
  },
  /**
   * LEARNING: Flexbox visualization
   * Without flexDirection: 'row':
   * [Title      ]
   * [Badge      ]
   *
   * With flexDirection: 'row' and justifyContent: 'space-between':
   * [Title              Badge]
   */

  title: {
    fontSize: 18, // Size of text
    fontWeight: '600', // Semi-bold (100-900, 400=normal, 700=bold)
    color: colors.textPrimary, // Almost black
    flex: 1, // Take up remaining space (pushes badge to the right)
    marginRight: 8, // Space between title and badge
  },
  /**
   * LEARNING: flex property
   * - flex: 1 means "take up available space"
   * - Useful for responsive layouts
   * - Here it prevents title from overlapping badge
   */

  categoryBadge: {
    backgroundColor: colors.primary, // Blue background
    paddingHorizontal: 8, // Horizontal padding (left + right)
    paddingVertical: 4, // Vertical padding (top + bottom)
    borderRadius: 6, // Rounded corners
  },
  /**
   * LEARNING: Directional padding
   * - paddingHorizontal: left + right
   * - paddingVertical: top + bottom
   * - WHY? Shorter than writing both separately
   * - Could also use: paddingLeft, paddingRight, paddingTop, paddingBottom
   */

  categoryText: {
    color: '#FFFFFF', // White text
    fontSize: 12, // Small text
    fontWeight: '600', // Semi-bold
  },

  content: {
    fontSize: 14, // Slightly smaller than title
    color: colors.textSecondary, // Gray text
    lineHeight: 20, // Space between lines (makes it more readable)
    marginBottom: 8, // Space below content
  },
  /**
   * LEARNING: lineHeight
   * - Controls vertical space between lines
   * - WHY? Improves readability
   * - Usually 1.4-1.6x the fontSize
   */

  footer: {
    flexDirection: 'row', // Horizontal layout
    justifyContent: 'space-between', // Push items to opposite ends
    alignItems: 'center', // Center vertically
  },
  /**
   * LEARNING: Footer layout (PHASE 3 NEW)
   * - flexDirection: 'row' arranges children horizontally
   * - justifyContent: 'space-between' pushes date left, button right
   * - alignItems: 'center' centers them vertically
   *
   * Visual:
   * [Date                    🗑️]
   * ^^^^^^^^^^^^^^^^^^^^^^^^
   * space-between creates maximum space
   */

  date: {
    fontSize: 12, // Small text
    color: colors.textLight, // Light gray
    flex: 1, // Take up available space (pushes button to right)
  },
  /**
   * LEARNING: flex: 1 on date (PHASE 3 UPDATE)
   * - Takes up remaining space
   * - Pushes delete button to the right
   * - Prevents text from overlapping button
   */

  deleteButton: {
    padding: 4, // Small padding around emoji
    marginLeft: 8, // Space between date and button
  },
  /**
   * LEARNING: Delete button styling (PHASE 3 NEW)
   * - Small padding makes it easier to tap
   * - marginLeft separates it from the date
   * - No background color (emoji is the visual)
   */

  deleteButtonText: {
    fontSize: 20, // Larger emoji
  },
  /**
   * LEARNING: Emoji sizing
   * - fontSize controls emoji size
   * - 20 is large enough to tap easily
   * - Emojis are just text characters
   */
});

/**
 * LEARNING: Export
 * - Makes this component available to other files
 * - Other files do: import NoteCard from '../components/NoteCard'
 * - Then use it: <NoteCard note={myNote} onPress={handlePress} />
 */
export default NoteCard;

/**
 * HOW TO USE THIS COMPONENT:
 *
 * import NoteCard from '../components/NoteCard';
 *
 * function MyScreen() {
 *   const myNote = {
 *     id: '1',
 *     title: 'Shopping List',
 *     content: 'Buy milk and eggs',
 *     category: 'Personal',
 *     createdAt: '2025-12-30T10:00:00.000Z',
 *     updatedAt: '2025-12-30T10:00:00.000Z',
 *   };
 *
 *   const handleCardPress = () => {
 *     console.log('Card was pressed!');
 *   };
 *
 *   return (
 *     <NoteCard note={myNote} onPress={handleCardPress} />
 *   );
 * }
 *
 * This will display a card with the note's title, content preview,
 * category badge, and formatted date. When tapped, it calls handleCardPress.
 */
