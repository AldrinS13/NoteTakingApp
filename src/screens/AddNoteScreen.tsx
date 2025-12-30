/**
 * ADDNOTESCREEN - Screen for creating and editing notes
 *
 * LEARNING: Form handling in React Native
 * - TextInput for user input
 * - Controlled components (state drives input values)
 * - Keyboard management
 * - Navigation integration
 *
 * PHASE 2: Just the UI and navigation
 * PHASE 3: Added actual save/edit functionality with CRUD operations
 * PHASE 5: Using Context API for global state (much cleaner!)
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { colors } from '../constants/colors';
import {
  AddNoteScreenNavigationProp,
  AddNoteScreenRouteProp,
} from '../types/navigation';
import { Note, Category } from '../types';
import { useNotes } from '../hooks/useNotes';

/**
 * LEARNING: Import updates for Phase 5
 * - Added: Note, Category types (for type safety)
 * - Added: useNotes hook (access to context)
 * - Removed: Nothing! Just added new imports
 *
 * PHASE 5 BENEFIT:
 * - Now we get functions from context, not route params
 * - Type-safe, no 'as any' hacks needed
 * - Much cleaner code!
 */

/**
 * LEARNING: Component props interface
 * - navigation: For navigating between screens
 * - route: For receiving parameters from previous screen
 */
interface AddNoteScreenProps {
  navigation: AddNoteScreenNavigationProp;
  route: AddNoteScreenRouteProp;
}

/**
 * AddNoteScreen Component
 */
const AddNoteScreen = ({ navigation, route }: AddNoteScreenProps) => {
  /**
   * LEARNING: useState hook - Managing component state
   *
   * Syntax: const [value, setValue] = useState(initialValue);
   * - value: Current state value
   * - setValue: Function to update the state
   * - initialValue: Starting value
   *
   * WHY useState?
   * - React needs to know when data changes to re-render
   * - Direct variables won't trigger re-renders
   * - State changes → component re-renders → UI updates
   */

  /**
   * Title state - Stores the note's title
   */
  const [title, setTitle] = useState('');
  /**
   * LEARNING: Empty string '' is initial value
   * - User hasn't typed anything yet
   * - In Phase 3, if editing, we'll load the existing title
   */

  /**
   * Content state - Stores the note's body/content
   */
  const [content, setContent] = useState('');

  /**
   * Category state - Stores selected category
   */
  const [category, setCategory] = useState<Category>('Personal');
  /**
   * LEARNING: TypeScript type annotation on useState (PHASE 5 UPDATE)
   * - <Category> uses our imported type (cleaner than inline union)
   * - Category = 'Personal' | 'Work' | 'Ideas' | 'Todo'
   * - Prevents setting invalid categories like 'School'
   * - 'Personal' is the default
   */

  /**
   * LEARNING: Using Context API (PHASE 5 NEW!)
   *
   * BEFORE (Phases 3-4):
   * - const onSave = (route.params as any)?.onSave;
   * - const onUpdate = (route.params as any)?.onUpdate;
   * - const existingNote = (route.params as any)?.existingNote;
   * - Needed 'as any' type assertions (hacky!)
   * - Passed functions through navigation (not ideal)
   *
   * NOW (Phase 5):
   * - Get functions from context using useNotes()
   * - Type-safe, no 'as any' needed!
   * - Professional pattern
   */
  const { notes, addNote, updateNote } = useNotes();
  /**
   * LEARNING: Destructuring from useNotes
   * - notes: Array of all notes (to find existing note)
   * - addNote: Function to create new notes
   * - updateNote: Function to update existing notes
   * - deleteNote: Not needed here (only used in HomeScreen)
   *
   * HOW it works:
   * 1. useNotes() calls useContext(NotesContext)
   * 2. Gets value from NotesProvider
   * 3. Returns { notes, isLoading, addNote, updateNote, deleteNote }
   * 4. We destructure just what we need
   *
   * BENEFITS:
   * - Same functions across ALL components
   * - No passing through navigation
   * - Type-safe
   * - Clean code
   */

  /**
   * LEARNING: Accessing route params (PHASE 5 UPDATE)
   * - route.params?.noteId - Only param we need now!
   * - No more passing functions or note data
   * - We'll find the note in context's notes array
   */
  const noteId = route.params?.noteId;
  const isEditing = !!noteId; // !! converts to boolean (undefined → false, string → true)
  /**
   * LEARNING: Double negation (!!)
   * - !noteId → true if undefined, false if string
   * - !!noteId → false if undefined, true if string
   * - Converts any value to boolean
   * - Same as: Boolean(noteId)
   */

  /**
   * LEARNING: Finding existing note from context (PHASE 5 NEW!)
   * - If editing, find the note by ID in the notes array
   * - notes.find() searches and returns the matching note
   * - undefined if not found
   */
  const existingNote = isEditing ? notes.find((note) => note.id === noteId) : undefined;
  /**
   * LEARNING: Ternary with .find()
   * - isEditing ? notes.find(...) : undefined
   * - Only search if we're editing (has noteId)
   * - Otherwise undefined (creating new note)
   *
   * How .find() works:
   * 1. Iterates through notes array
   * 2. For each note, checks if note.id === noteId
   * 3. Returns first match (the note we're editing)
   * 4. Returns undefined if no match
   *
   * PHASE 5 BENEFIT:
   * - No need to pass existingNote through navigation!
   * - We have access to all notes via context
   * - Find it ourselves - cleaner, more flexible
   */

  /**
   * LEARNING: useEffect Hook - Running code when component mounts or updates
   *
   * PHASE 3 NEW: Pre-fill form when editing
   *
   * useEffect runs AFTER the component renders
   * Dependency array [existingNote] means:
   * - Run once on mount
   * - Run again if existingNote changes
   *
   * WHY useEffect?
   * - We can't set state during render (causes errors)
   * - useEffect runs AFTER render (safe to set state)
   * - Perfect for loading data into form
   */
  useEffect(() => {
    /**
     * If we're editing (existingNote exists), pre-fill the form
     */
    if (existingNote) {
      /**
       * LEARNING: Setting multiple states
       * - Each setState call triggers a re-render
       * - But React batches them (only one re-render)
       * - Form updates with all values at once
       */
      setTitle(existingNote.title);
      setContent(existingNote.content);
      setCategory(existingNote.category);

      console.log('Pre-filled form with existing note:', existingNote);
    }
    /**
     * LEARNING: Dependency array
     * - [existingNote] means run when existingNote changes
     * - Empty [] would mean run only once on mount
     * - No array would mean run on every render (usually bad!)
     *
     * Flow:
     * 1. Component renders (empty form)
     * 2. useEffect sees existingNote in params
     * 3. Sets title, content, category from existingNote
     * 4. Component re-renders (pre-filled form)
     * 5. User sees their note data ready to edit
     */
  }, [existingNote]);

  /**
   * Handle save button press (PHASE 5 UPDATE)
   * Now uses context functions instead of route params!
   */
  const handleSave = () => {
    /**
     * LEARNING: Form validation
     * - Check if required fields are filled
     * - Provide feedback to user if invalid
     */

    // Trim removes whitespace from start/end
    if (title.trim() === '') {
      Alert.alert('Error', 'Please enter a title');
      return; // Early return - stop execution
    }

    if (content.trim() === '') {
      Alert.alert('Error', 'Please enter some content');
      return;
    }

    /**
     * LEARNING: Early returns for validation
     * - Check conditions at the top
     * - Return early if invalid
     * - Reduces nesting (no else needed)
     * - More readable than if-else pyramids
     */

    /**
     * LEARNING: Conditional logic - Create vs Update (PHASE 5 UPDATE)
     *
     * BEFORE (Phases 3-4):
     * - if (isEditing && noteId && onUpdate) { onUpdate(...) }
     * - else if (onSave) { onSave(...) }
     * - Functions came from route params (hacky)
     *
     * NOW (Phase 5):
     * - Functions come from context (clean!)
     * - No need to check if functions exist
     * - Always available via useNotes()
     */
    if (isEditing && noteId) {
      /**
       * LEARNING: Updating an existing note (PHASE 5)
       * - Call updateNote from context
       * - Pass noteId to identify which note to update
       * - Pass new title, content, category
       * - Context's updateNote function handles the update
       *
       * Flow:
       * 1. User edits form
       * 2. Presses Save
       * 3. updateNote(noteId, title, content, category) called
       * 4. NotesContext's updateNote function runs
       * 5. notes.map finds and updates the note
       * 6. Context updates state
       * 7. ALL components using useNotes() re-render
       * 8. HomeScreen shows updated note automatically!
       */
      updateNote(noteId, title.trim(), content.trim(), category);
      console.log('Updated note:', noteId);
    } else {
      /**
       * LEARNING: Creating a new note (PHASE 5)
       * - Call addNote from context
       * - Pass title, content, category
       * - Context's addNote function creates the note
       *
       * Flow:
       * 1. User fills form
       * 2. Presses Save
       * 3. addNote(title, content, category) called
       * 4. NotesContext's addNote function runs
       * 5. Creates new note object with generated ID
       * 6. [...notes, newNote] adds it to array
       * 7. Context updates state
       * 8. ALL components using useNotes() re-render
       * 9. HomeScreen shows new note automatically!
       */
      addNote(title.trim(), content.trim(), category);
      console.log('Created new note');
    }

    /**
     * LEARNING: .trim() on values
     * - Removes whitespace from start and end
     * - '  Hello  '.trim() → 'Hello'
     * - WHY? Clean data, no accidental spaces
     * - Applied just before saving
     */

    /**
     * LEARNING: Navigation after save
     * - navigation.goBack() returns to previous screen
     * - In this case, back to HomeScreen
     * - HomeScreen automatically shows updated/new note
     * - WHY? Context state changed, ALL components re-render
     */
    navigation.goBack();

    /**
     * PHASE 5 SUMMARY - What happens now:
     *
     * Creating a new note:
     * 1. User taps FAB on HomeScreen
     * 2. Navigates to AddNoteScreen (no params!)
     * 3. AddNoteScreen calls useNotes() to get addNote
     * 4. User fills title, content, category
     * 5. Presses Save
     * 6. handleSave validates and calls addNote (from context)
     * 7. NotesContext creates note and updates global state
     * 8. navigation.goBack() returns to HomeScreen
     * 9. HomeScreen (using useNotes()) automatically has new note
     * 10. FlatList re-renders, new note appears
     *
     * Editing existing note:
     * 1. User taps note card on HomeScreen
     * 2. Navigates to AddNoteScreen with noteId only
     * 3. AddNoteScreen calls useNotes() to get notes and updateNote
     * 4. Finds existing note in notes array using noteId
     * 5. useEffect pre-fills form with existing data
     * 6. User edits fields
     * 7. Presses Save
     * 8. handleSave validates and calls updateNote (from context)
     * 9. NotesContext updates note in global state
     * 10. navigation.goBack() returns to HomeScreen
     * 11. HomeScreen (using useNotes()) automatically has updated note
     * 12. FlatList re-renders, changes appear
     *
     * PHASE 5 BENEFITS:
     * - No passing functions through navigation!
     * - Type-safe (no 'as any')
     * - Context automatically syncs ALL components
     * - Much cleaner, more maintainable code
     */
  };

  /**
   * LEARNING: Component render
   * - Multiple wrapper components for different purposes
   * - Each solves a specific problem
   */
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={100}>
      {/**
       * LEARNING: KeyboardAvoidingView
       * - Problem: Keyboard covers input fields on mobile
       * - Solution: Automatically moves content up when keyboard appears
       *
       * Props:
       * - behavior: How it moves content
       *   'padding' (iOS) = adds padding
       *   'height' (Android) = adjusts height
       * - keyboardVerticalOffset: Extra space (for headers)
       *
       * WHY different for iOS/Android?
       * - Platforms handle keyboards differently
       * - Platform.OS gives you: 'ios' or 'android'
       */}

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        {/**
         * LEARNING: ScrollView
         * - Makes content scrollable
         * - WHY? Note content might be long
         * - Keyboard might cover inputs
         *
         * Props:
         * - style: Outer container style
         * - contentContainerStyle: Inner content style
         * - keyboardShouldPersistTaps="handled"
         *   Allows tapping buttons when keyboard is open
         */}

        {/* Title Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Title</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter note title..."
            placeholderTextColor={colors.textLight}
            value={title}
            onChangeText={setTitle}
            maxLength={100}
            autoFocus={!isEditing}
          />
          {/**
           * LEARNING: TextInput - Most important form component
           *
           * Props:
           * - style: How it looks
           * - placeholder: Gray hint text
           * - placeholderTextColor: Color of placeholder
           * - value: Current text (from state)
           * - onChangeText: Function called when text changes
           * - maxLength: Limit characters
           * - autoFocus: Automatically show keyboard (for new notes)
           *
           * LEARNING: Controlled component pattern
           * - value={title} - State controls what's shown
           * - onChangeText={setTitle} - Updates state when user types
           * - Single source of truth (state has the value)
           *
           * Flow:
           * 1. User types "H"
           * 2. onChangeText called with "H"
           * 3. setTitle("H") updates state
           * 4. Component re-renders
           * 5. TextInput shows "H" (from value prop)
           *
           * WHY this pattern?
           * - State always matches input
           * - Can manipulate text before displaying
           * - Easy to reset/clear inputs
           */}
        </View>

        {/* Category Selection */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Category</Text>
          <View style={styles.categoryContainer}>
            {/**
             * LEARNING: Rendering category buttons
             * - We'll map over categories to create buttons
             * - For now, hardcoded for simplicity
             */}
            {(['Personal', 'Work', 'Ideas', 'Todo'] as const).map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryButton,
                  category === cat && styles.categoryButtonActive,
                ]}
                onPress={() => setCategory(cat)}>
                {/**
                 * LEARNING: Array syntax for styles
                 * style={[style1, condition && style2]}
                 *
                 * - [styles.categoryButton, ...] - Always applied
                 * - category === cat && styles.categoryButtonActive
                 *   Only applied if this category is selected
                 *
                 * Result: Selected button has both styles
                 *
                 * LEARNING: Logical AND (&&) for conditional styling
                 * - false && anything → false (ignored by React)
                 * - true && style → style (applied)
                 */}
                <Text
                  style={[
                    styles.categoryButtonText,
                    category === cat && styles.categoryButtonTextActive,
                  ]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
            {/**
             * LEARNING: .map() for rendering lists
             * - ['Personal', 'Work', 'Ideas', 'Todo'].map(cat => ...)
             * - Transforms array into array of components
             * - Each item needs a unique 'key' prop
             *
             * LEARNING: 'as const'
             * - Makes TypeScript treat array as tuple of literals
             * - Allows setCategory(cat) without type errors
             * - Without it, cat is just 'string', not specific literal
             */}
          </View>
        </View>

        {/* Content Input */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Content</Text>
          <TextInput
            style={[styles.input, styles.contentInput]}
            placeholder="Write your note here..."
            placeholderTextColor={colors.textLight}
            value={content}
            onChangeText={setContent}
            multiline
            numberOfLines={10}
            textAlignVertical="top"
          />
          {/**
           * LEARNING: Multiline TextInput
           * - multiline: Allows multiple lines (like textarea in HTML)
           * - numberOfLines: Initial height (10 lines)
           * - textAlignVertical="top": Text starts at top (not centered)
           *
           * WHY multiline?
           * - Notes can be long
           * - Better UX than single line
           */}
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>
            {isEditing ? 'Update Note' : 'Save Note'}
          </Text>
          {/**
           * LEARNING: Dynamic button text
           * - Shows "Update Note" when editing
           * - Shows "Save Note" when creating
           * - Better UX (user knows what will happen)
           */}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

/**
 * STYLES
 */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    padding: 20,
  },

  inputGroup: {
    marginBottom: 24, // Space between form fields
  },

  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  /**
   * LEARNING: Labels for accessibility
   * - Tells users what each input is for
   * - Professional form design
   */

  input: {
    backgroundColor: colors.cardBackground, // White background
    borderWidth: 1,
    borderColor: colors.border, // Light gray border
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: colors.textPrimary,
  },
  /**
   * LEARNING: TextInput styling
   * - backgroundColor: Background color
   * - borderWidth + borderColor: Border around input
   * - borderRadius: Rounded corners
   * - padding: Space inside input
   * - fontSize: Size of typed text
   */

  contentInput: {
    height: 200, // Taller for multi-line
    textAlignVertical: 'top', // Android: start text at top
  },

  categoryContainer: {
    flexDirection: 'row', // Horizontal layout
    flexWrap: 'wrap', // Wrap to next line if needed
    gap: 8, // Space between buttons (newer React Native feature)
  },
  /**
   * LEARNING: flexWrap
   * - 'wrap': Items go to next line if too wide
   * - 'nowrap': Items stay on one line (might overflow)
   *
   * LEARNING: gap property
   * - New in React Native 0.71+
   * - Adds space between flex children
   * - Replaces marginRight/marginBottom hacks
   */

  categoryButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20, // Pill shape
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cardBackground,
  },

  categoryButtonActive: {
    backgroundColor: colors.primary, // Blue when selected
    borderColor: colors.primary,
  },
  /**
   * LEARNING: Active state styling
   * - Default: white background, gray border
   * - Active: blue background, blue border
   * - Applied conditionally with style array
   */

  categoryButtonText: {
    fontSize: 14,
    color: colors.textSecondary,
  },

  categoryButtonTextActive: {
    color: '#FFFFFF', // White text when selected
    fontWeight: '600',
  },

  saveButton: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default AddNoteScreen;

/**
 * PHASE 2 RECAP - What we learned:
 *
 * 1. useState - Managing component state
 * 2. TextInput - Getting user input
 * 3. Controlled components - State drives input values
 * 4. Form validation - Checking required fields
 * 5. KeyboardAvoidingView - Handling keyboard
 * 6. ScrollView - Making content scrollable
 * 7. Platform.OS - Detecting iOS vs Android
 * 8. Conditional styling - Different styles based on state
 * 9. Navigation integration - Using navigation prop
 * 10. Route params - Receiving data from previous screen
 *
 * NEXT: Update HomeScreen to navigate to this screen!
 */
