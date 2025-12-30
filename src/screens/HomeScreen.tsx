/**
 * HOMESCREEN COMPONENT - Main screen displaying all notes
 *
 * LEARNING: Screen vs Component
 * - Screen: Full-page view (HomeScreen, AddNoteScreen)
 * - Component: Smaller reusable piece (NoteCard, Button)
 * - Screens typically use components to build the UI
 *
 * PHASE 2 UPDATE: Added navigation support and FAB (Floating Action Button)
 * PHASE 3 UPDATE: Added state management and CRUD operations
 * PHASE 4 UPDATE: Added data persistence with AsyncStorage
 * PHASE 5 UPDATE: Using Context API for global state (much cleaner!)
 */

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Animated } from 'react-native';
import NoteCard from '../components/NoteCard';
import SearchBar from '../components/SearchBar';
import { Note, Category } from '../types';
import { HomeScreenNavigationProp } from '../types/navigation';
import { colors } from '../constants/colors';
import { useNotes } from '../hooks/useNotes';

/**
 * LEARNING: Import updates for Phase 6
 * - Added: useState (for search and filter state)
 * - Added: useMemo (for performance optimization of filtering)
 * - Added: SearchBar component (our new search UI)
 * - Added: Category type (for category filtering)
 *
 * PHASE 5 had: Only context access
 * PHASE 6 adds: Local UI state for search/filters + performance optimization
 *
 * WHY add useState back?
 * - Search query is LOCAL UI state (doesn't need to be global)
 * - Filter selection is LOCAL UI state
 * - Only this screen needs these values
 * - Different from notes data (which is global)
 *
 * WHY useMemo?
 * - Filtering can be expensive with many notes
 * - useMemo caches the filtered result
 * - Only recalculates when dependencies change
 * - Performance optimization!
 */

/**
 * LEARNING: Component props with navigation
 * - Screens receive 'navigation' prop automatically
 * - Type it properly for autocomplete and safety
 */
interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

/**
 * THE COMPONENT - HomeScreen displays a list of notes
 *
 * PHASE 5: Now uses Context API for global state management
 * Dramatically simpler than managing state locally!
 */
const HomeScreen = ({ navigation }: HomeScreenProps) => {
  /**
   * LEARNING: useNotes Hook (PHASE 5)
   *
   * Get global state from context:
   * - notes: Array of all notes (from context)
   * - isLoading: Loading state (from context)
   * - deleteNote: Function to delete notes (from context)
   */
  const { notes, isLoading, deleteNote } = useNotes();

  /**
   * LEARNING: Local UI State (PHASE 6 NEW!)
   *
   * Search and filter state - LOCAL to this screen
   * - Not in context (only HomeScreen needs it)
   * - Used to filter the notes array
   * - Updates in real-time as user types/selects
   */

  /**
   * Search query state
   * - Stores what user types in search bar
   * - Empty string initially (no search active)
   * - Updates on every keystroke
   */
  const [searchQuery, setSearchQuery] = useState('');

  /**
   * Category filter state
   * - null = show all categories (no filter)
   * - 'Personal' = show only Personal notes
   * - 'Work' = show only Work notes, etc.
   *
   * LEARNING: null vs undefined
   * - null: Intentionally no value (no filter selected)
   * - undefined: Value not set yet
   * - We use null to mean "all categories"
   */
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  /**
   * LEARNING: Type annotation
   * - <Category | null> means value can be:
   *   - 'Personal' | 'Work' | 'Ideas' | 'Todo' (Category type)
   *   - null (no filter)
   * - TypeScript prevents setting invalid values
   * - setSelectedCategory('School') would error!
   */

  /**
   * Refreshing state - for pull-to-refresh (PHASE 7 NEW!)
   * - Shows loading spinner when pulling down to refresh
   * - Simulates refreshing data from server
   * - Professional mobile UX pattern
   */
  const [refreshing, setRefreshing] = useState(false);
  /**
   * LEARNING: Pull-to-refresh state
   * - false: Not refreshing (default)
   * - true: Currently refreshing (spinner shown)
   * - Controls FlatList's refresh indicator
   */

  /**
   * LEARNING: Animated value for fade-in (PHASE 7 NEW!)
   *
   * - useRef creates a persistent value across renders
   * - Animated.Value creates an animated value
   * - Starts at 0 (invisible)
   * - Will animate to 1 (visible)
   *
   * WHY useRef?
   * - Animated.Value must persist between renders
   * - useState would recreate it each render (wrong!)
   * - useRef.current stays the same across renders
   */
  const fadeAnim = useRef(new Animated.Value(0)).current;
  /**
   * LEARNING: useRef breakdown
   * - useRef(initialValue): Creates a ref
   * - new Animated.Value(0): Creates animated value starting at 0
   * - .current: Gets the actual value from the ref
   *
   * This pattern is common with Animated API:
   * const animValue = useRef(new Animated.Value(startValue)).current;
   */

  /**
   * LEARNING: Fade-in animation effect (PHASE 7 NEW!)
   *
   * Runs when loading completes
   * - Waits for isLoading to become false
   * - Then fades in the content
   */
  useEffect(() => {
    /**
     * Only animate when not loading
     * If still loading, do nothing
     */
    if (!isLoading) {
      /**
       * LEARNING: Animated.timing()
       * - Creates a timing animation
       * - Smoothly changes value over time
       * - Like CSS transition
       */
      Animated.timing(fadeAnim, {
        toValue: 1, // Animate to 1 (fully visible)
        duration: 500, // Animation duration in milliseconds
        useNativeDriver: true, // Use native animation driver (better performance)
      }).start();
      /**
       * LEARNING: Animation parameters
       * - fadeAnim: The value to animate
       * - toValue: Target value (0 = invisible, 1 = visible)
       * - duration: How long in ms (500ms = 0.5 seconds)
       * - useNativeDriver: Run on native thread (smoother, faster)
       * - .start(): Begin the animation
       *
       * HOW it works:
       * 1. isLoading changes from true to false
       * 2. useEffect runs
       * 3. Animated.timing creates animation
       * 4. Animation runs over 500ms
       * 5. fadeAnim goes from 0 → 1
       * 6. UI fades in smoothly
       */
    }
  }, [isLoading, fadeAnim]);
  /**
   * LEARNING: useEffect dependencies
   * - [isLoading, fadeAnim]: Run when these change
   * - isLoading: Changes when loading completes
   * - fadeAnim: Doesn't change, but ESLint wants it listed
   *
   * Animation flow:
   * 1. App starts: isLoading=true, fadeAnim=0 (invisible)
   * 2. Notes load from storage
   * 3. Context sets isLoading=false
   * 4. useEffect detects isLoading changed
   * 5. Starts animation: fadeAnim 0→1
   * 6. Content fades in over 500ms
   * 7. User sees smooth appearance!
   */

  /**
   * LEARNING: useMemo - Performance optimization (PHASE 6 NEW!)
   *
   * Filters notes based on search query and category
   * - useMemo caches the result
   * - Only recalculates when dependencies change
   * - Prevents unnecessary filtering on every render
   *
   * WHY useMemo?
   * - Filtering can be expensive with many notes
   * - Component re-renders often (state changes, parent updates)
   * - Don't want to re-filter if notes/search/category didn't change
   * - Performance optimization!
   *
   * Syntax: useMemo(() => expensiveCalculation, [dependencies])
   * - First param: Function that returns the computed value
   * - Second param: Array of dependencies
   * - Only re-runs when dependencies change
   */
  const filteredNotes = useMemo(() => {
    /**
     * LEARNING: Arrow function in useMemo
     * - Returns the filtered array
     * - This function only runs when dependencies change
     */

    /**
     * Start with all notes from context
     */
    let filtered = notes;

    /**
     * LEARNING: Filter by search query
     * - Case-insensitive search
     * - Searches in title AND content
     * - Only if searchQuery is not empty
     */
    if (searchQuery.trim() !== '') {
      /**
       * LEARNING: .filter() method
       * - Creates new array with items that pass the test
       * - Doesn't modify original array
       * - Returns new array
       *
       * How it works:
       * 1. Iterates through each note
       * 2. Runs test function on each note
       * 3. If function returns true, includes note in result
       * 4. If function returns false, excludes note
       */
      filtered = filtered.filter((note) => {
        /**
         * LEARNING: Case-insensitive search
         * - Convert both to lowercase before comparing
         * - "Hello".toLowerCase() === "hello"
         * - Finds "Hello" when user searches "hello"
         */
        const query = searchQuery.toLowerCase();
        const title = note.title.toLowerCase();
        const content = note.content.toLowerCase();

        /**
         * LEARNING: .includes() method
         * - Checks if string contains substring
         * - "Hello World".includes("World") → true
         * - "Hello World".includes("Foo") → false
         *
         * Return true if query is in title OR content
         * - || means OR (one or both must be true)
         * - Searches both fields
         */
        return title.includes(query) || content.includes(query);
      });
      /**
       * LEARNING: Filter flow example
       *
       * notes = [
       *   { title: "Hello", content: "World" },
       *   { title: "Goodbye", content: "Moon" }
       * ]
       * searchQuery = "world"
       *
       * Step by step:
       * 1. query = "world" (lowercase)
       * 2. First note: title="hello", content="world"
       *    - "hello".includes("world") → false
       *    - "world".includes("world") → true
       *    - false || true → true ✓ INCLUDE
       * 3. Second note: title="goodbye", content="moon"
       *    - "goodbye".includes("world") → false
       *    - "moon".includes("world") → false
       *    - false || false → false ✗ EXCLUDE
       * 4. Result: [{ title: "Hello", content: "World" }]
       */
    }

    /**
     * LEARNING: Filter by category
     * - Only if a category is selected
     * - selectedCategory === null means "all categories"
     */
    if (selectedCategory !== null) {
      /**
       * Filter notes by matching category
       * - note.category === selectedCategory
       * - Only includes notes with matching category
       */
      filtered = filtered.filter((note) => note.category === selectedCategory);
      /**
       * LEARNING: Chaining filters
       * - filtered = filtered.filter(...).filter(...)
       * - First filter: applies search
       * - Second filter: applies category
       * - Both filters combine (AND logic)
       *
       * Example:
       * - Search: "meeting"
       * - Category: "Work"
       * - Result: Work notes that contain "meeting"
       */
    }

    /**
     * Return the filtered array
     * - Could be all notes (no filters)
     * - Could be subset (with filters)
     * - Could be empty (no matches)
     */
    return filtered;
  }, [notes, searchQuery, selectedCategory]);
  /**
   * LEARNING: useMemo dependencies
   * - [notes, searchQuery, selectedCategory]
   * - Re-runs filtering when ANY of these change
   * - If nothing changes, returns cached result
   *
   * Examples:
   * 1. User types in search → searchQuery changes → recalculate
   * 2. User selects category → selectedCategory changes → recalculate
   * 3. User adds note → notes changes → recalculate
   * 4. User scrolls list → nothing changes → use cached result (fast!)
   *
   * Performance benefit:
   * - Without useMemo: Filters on EVERY render (slow with many notes)
   * - With useMemo: Only filters when needed (fast!)
   */

  /**
   * LEARNING: Pull-to-refresh handler (PHASE 7 NEW!)
   *
   * Called when user pulls down the list to refresh
   * - Shows spinner
   * - Simulates refresh (could reload from server)
   * - Hides spinner after delay
   *
   * In a real app, this would:
   * - Fetch latest data from API
   * - Update context with new data
   * - Hide spinner when complete
   */
  const handleRefresh = async () => {
    /**
     * LEARNING: async function
     * - Can use await inside
     * - Returns a Promise
     * - Perfect for simulating async operations
     */

    /**
     * Set refreshing to true
     * - Shows loading spinner in FlatList
     * - User sees visual feedback
     */
    setRefreshing(true);

    /**
     * LEARNING: Simulating refresh delay
     * - In real app: await fetchNotesFromAPI()
     * - Here: just wait 1 second for demo
     * - setTimeout wrapped in Promise
     */
    await new Promise<void>((resolve) => setTimeout(resolve, 1000));
    /**
     * LEARNING: Promise with setTimeout
     * - new Promise creates a promise
     * - resolve: Function to call when done
     * - setTimeout: Wait 1000ms (1 second)
     * - await: Wait for timeout to complete
     *
     * This simulates network delay
     * Real app would do: await loadNotes()
     */

    /**
     * Hide spinner
     * - Refresh complete
     * - Notes already loaded from context
     */
    setRefreshing(false);

    /**
     * LEARNING: Why pull-to-refresh?
     * - Common mobile pattern
     * - Gives user control to refresh
     * - Visual feedback (spinner)
     * - Professional UX
     *
     * In our app:
     * - Notes already loaded from context
     * - Just simulates refresh for UX
     * - In real app with API, would fetch new data
     *
     * Flow:
     * 1. User pulls down list
     * 2. handleRefresh called
     * 3. setRefreshing(true) → spinner shows
     * 4. Wait 1 second (simulated delay)
     * 5. setRefreshing(false) → spinner hides
     * 6. User feels app is "fresh"
     */
  };

  /**
   * LEARNING: Navigation Handlers (PHASE 5 UPDATE)
   * - Still handle navigation
   * - But NO MORE passing functions as params!
   * - AddNoteScreen will use useNotes() to get functions
   * - Clean, type-safe, no 'as any' hacks
   */

  /**
   * Handle tapping a note card - Navigate to edit
   *
   * PHASE 5 CHANGE: Only pass noteId, not functions!
   *
   * @param note - The note that was tapped
   */
  const handleNotePress = (note: Note) => {
    /**
     * LEARNING: Simplified navigation (PHASE 5)
     *
     * BEFORE (Phase 4):
     * navigation.navigate('AddNote', {
     *   noteId: note.id,
     *   existingNote: note,
     *   onUpdate: updateNote,  ← Passing function (hacky)
     * } as any);                ← Type assertion needed
     *
     * NOW (Phase 5):
     * navigation.navigate('AddNote', { noteId: note.id });
     * - Only pass data (noteId)
     * - AddNoteScreen uses useNotes() to get functions
     * - No type assertions needed
     * - Clean, type-safe!
     *
     * Flow:
     * 1. User taps note card
     * 2. Navigate with only noteId
     * 3. AddNoteScreen receives noteId
     * 4. AddNoteScreen calls useNotes() to get updateNote function
     * 5. User edits and saves
     * 6. updateNote (from context) updates global state
     * 7. Both screens re-render with updated data
     */
    navigation.navigate('AddNote', { noteId: note.id });
  };

  /**
   * LEARNING: Handler for FAB (Floating Action Button) - PHASE 5 SIMPLIFIED
   * Navigates to AddNoteScreen to create a new note
   *
   * PHASE 5 CHANGE: No more passing functions!
   * - AddNoteScreen will use useNotes() to get addNote function
   * - Clean, type-safe, no 'as any' hacks
   */
  const handleAddNote = () => {
    /**
     * LEARNING: Simplified navigation (PHASE 5)
     *
     * BEFORE (Phases 3-4):
     * navigation.navigate('AddNote', {
     *   onSave: addNote,  ← Passing function
     * } as any);          ← Type assertion needed
     *
     * NOW (Phase 5):
     * - Just navigate, no params needed
     * - AddNoteScreen uses useNotes() to get addNote
     * - No type assertions, fully type-safe
     * - Much cleaner!
     *
     * Flow:
     * 1. User taps FAB
     * 2. Navigate to AddNote (empty params object)
     * 3. AddNoteScreen calls useNotes() to get addNote function
     * 4. User creates and saves note
     * 5. addNote (from context) updates global state
     * 6. Both screens re-render with new note
     */
    navigation.navigate('AddNote', {});
  };

  /**
   * LEARNING: renderItem function for FlatList
   *
   * FlatList needs to know HOW to render each item
   * This function receives an object with 'item' property
   * and returns the JSX for that item
   *
   * PHASE 3 UPDATE: Now passes deleteNote function to NoteCard
   *
   * @param item - The note object from our array
   */
  const renderNoteCard = ({ item }: { item: Note }) => {
    /**
     * LEARNING: Destructuring function parameters
     * FlatList passes: { item: noteObject, index: 0 }
     * We destructure to get just 'item'
     *
     * Could also write:
     * const renderNoteCard = (data) => {
     *   const note = data.item;
     *   return <NoteCard ... />
     * }
     */

    return (
      <NoteCard
        note={item}
        onPress={() => handleNotePress(item)}
        onDelete={() => deleteNote(item.id)}
      />
    );
    /**
     * LEARNING: Passing props to NoteCard (PHASE 3 UPDATE)
     * - note={item} passes the note data
     * - onPress={() => handleNotePress(item)} for editing
     * - onDelete={() => deleteNote(item.id)} for deleting
     *
     * WHY arrow function here?
     * - onPress={handleNotePress(item)} would call it immediately!
     * - onPress={() => handleNotePress(item)} creates a function to call later
     *
     * Think of it as:
     * - handleNotePress(item) = "Call this NOW"
     * - () => handleNotePress(item) = "Call this WHEN the card is pressed"
     *
     * LEARNING: Passing different callbacks
     * - onPress: Navigate to edit the note
     * - onDelete: Delete the note (with confirmation)
     * - NoteCard decides WHEN to call them (button press)
     * - HomeScreen decides WHAT happens (edit or delete)
     */
  };

  /**
   * LEARNING: Smart empty state component (PHASE 7 IMPROVED!)
   * Shows different messages based on context
   * - No notes at all
   * - Search with no results
   * - Category filter with no results
   * - Better UX with context-aware messaging
   */
  const renderEmptyState = () => {
    /**
     * LEARNING: Conditional empty state messages
     * Determine WHY the list is empty and show appropriate message
     */

    /**
     * Case 1: User is searching but no matches
     */
    if (searchQuery.trim() !== '') {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🔍</Text>
          <Text style={styles.emptyText}>No matches found</Text>
          <Text style={styles.emptySubtext}>
            Try a different search term
          </Text>
        </View>
      );
    }

    /**
     * Case 2: User filtered by category but no notes in that category
     */
    if (selectedCategory !== null) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>📁</Text>
          <Text style={styles.emptyText}>No {selectedCategory} notes</Text>
          <Text style={styles.emptySubtext}>
            Tap the + button to create a {selectedCategory} note
          </Text>
        </View>
      );
      /**
       * LEARNING: Template string in JSX
       * - {selectedCategory} inserts the category name
       * - Shows: "No Work notes" or "No Personal notes"
       * - Dynamic, context-aware message
       */
    }

    /**
     * Case 3: No notes at all (default state)
     */
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>📝</Text>
        <Text style={styles.emptyText}>No notes yet</Text>
        <Text style={styles.emptySubtext}>
          Tap the + button to create your first note
        </Text>
      </View>
    );
    /**
     * LEARNING: Why smart empty states?
     * - Better UX: User knows WHY list is empty
     * - Clear guidance: What to do next
     * - Context-aware: Different messages for different scenarios
     * - Professional polish
     *
     * Examples:
     * 1. New user → "No notes yet" (encouraging)
     * 2. Searching for "meeting" → "No matches found" (try again)
     * 3. Filtering by "Work" → "No Work notes" (specific)
     *
     * This is what makes apps feel polished!
     */
  };

  /**
   * LEARNING: Component return - Building the UI (PHASE 4 UPDATE)
   * Now includes loading state check
   */
  return (
    <View style={styles.container}>
      {/**
       * LEARNING: Container pattern
       * - Outer View with flex: 1 takes full screen
       * - Common pattern in React Native screens
       */}

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Notes</Text>
        <Text style={styles.headerSubtitle}>
          {filteredNotes.length} of {notes.length} {notes.length === 1 ? 'note' : 'notes'}
        </Text>
        {/**
         * LEARNING: Showing filtered count (PHASE 6)
         * - filteredNotes.length: Number of notes after filtering
         * - notes.length: Total number of notes
         * - Shows: "2 of 10 notes" when filtering
         * - Shows: "10 of 10 notes" when not filtering
         *
         * WHY show both?
         * - User knows total notes available
         * - User knows how many match filters
         * - Better UX, clear feedback
         */}
      </View>

      {/**
       * LEARNING: Search and Filter UI (PHASE 6 NEW!)
       * - SearchBar for text search
       * - Category buttons for filtering
       * - Between header and content
       */}
      <View style={styles.filterContainer}>
        {/**
         * SearchBar Component
         * - Controlled component (we manage state)
         * - value: Current search query
         * - onChangeText: Updates search query
         * - Real-time search as user types
         */}
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search notes..."
        />
        {/**
         * LEARNING: Controlled SearchBar
         * - value={searchQuery}: Display current search
         * - onChangeText={setSearchQuery}: Update on keystroke
         * - setSearchQuery is from useState
         *
         * Flow:
         * 1. User types "h"
         * 2. SearchBar calls onChangeText("h")
         * 3. setSearchQuery("h") updates state
         * 4. searchQuery changes → useMemo recalculates
         * 5. filteredNotes updates
         * 6. FlatList re-renders with new results
         * 7. All happens instantly!
         */}

        {/**
         * Category Filter Buttons
         * - Horizontal scroll of category chips
         * - "All" + each category
         * - Highlights selected category
         */}
        <View style={styles.categoryFilters}>
          {/**
           * "All" button - Clears category filter
           * - Shows all categories
           * - Active when selectedCategory === null
           */}
          <TouchableOpacity
            style={[
              styles.categoryFilterButton,
              selectedCategory === null && styles.categoryFilterButtonActive,
            ]}
            onPress={() => setSelectedCategory(null)}
            activeOpacity={0.7}>
            <Text
              style={[
                styles.categoryFilterText,
                selectedCategory === null && styles.categoryFilterTextActive,
              ]}>
              All
            </Text>
          </TouchableOpacity>
          {/**
           * LEARNING: "All" button logic
           * - selectedCategory === null: No filter (show all)
           * - Active styling when selectedCategory is null
           * - Tapping sets category to null (clears filter)
           */}

          {/**
           * Category buttons - One for each category
           * - Personal, Work, Ideas, Todo
           * - Highlights when selected
           * - Tapping filters to that category
           */}
          {(['Personal', 'Work', 'Ideas', 'Todo'] as const).map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryFilterButton,
                selectedCategory === category && styles.categoryFilterButtonActive,
              ]}
              onPress={() => setSelectedCategory(category)}
              activeOpacity={0.7}>
              <Text
                style={[
                  styles.categoryFilterText,
                  selectedCategory === category && styles.categoryFilterTextActive,
                ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
          {/**
           * LEARNING: Press feedback on filter buttons (PHASE 7)
           * - activeOpacity={0.7}: Same as note cards
           * - Consistent press feedback across app
           * - User knows buttons are tappable
           * - Professional UX polish
           */}
          {/**
           * LEARNING: Category filter buttons
           * - .map() creates button for each category
           * - selectedCategory === category: This one is active
           * - onPress={() => setSelectedCategory(category)}:
           *   - Sets selected category
           *   - Triggers useMemo recalculation
           *   - Updates filtered results
           *
           * LEARNING: Conditional styling
           * - style={[baseStyle, condition && activeStyle]}
           * - Base style always applied
           * - Active style only if category matches selected
           *
           * Flow:
           * 1. User taps "Work" button
           * 2. setSelectedCategory('Work') updates state
           * 3. selectedCategory changes → useMemo recalculates
           * 4. filteredNotes = only Work notes
           * 5. FlatList shows only Work notes
           * 6. "Work" button highlighted
           */}
        </View>
      </View>

      {/**
       * LEARNING: Conditional rendering (PHASE 4)
       * - Shows loading spinner OR notes list
       * - isLoading ? <Loading> : <List>
       * - Ternary operator for rendering different UI
       *
       * WHY?
       * - Better UX: User knows app is working
       * - Prevents flashing empty state while loading
       * - Professional app behavior
       */}
      {isLoading ? (
        /**
         * LEARNING: Loading indicator component
         * - ActivityIndicator is React Native's built-in spinner
         * - Shows while loading notes from storage
         * - Centered on screen
         */
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>Loading notes...</Text>
          {/**
           * LEARNING: ActivityIndicator props
           * - size: 'small' or 'large'
           * - color: Any color value
           * - Automatically animates (spins)
           *
           * WHY ActivityIndicator?
           * - Native component (looks like iOS/Android spinners)
           * - Lightweight, performant
           * - Accessible (screen readers know it's loading)
           */}
        </View>
      ) : (
        /**
         * Not loading, show the notes list with fade-in animation
         * - Animated.View for fade effect
         * - FlatList for notes
         * - Pull-to-refresh enabled
         *
         * PHASE 7: Wrapped in Animated.View for smooth appearance
         */
        <Animated.View style={[styles.animatedContainer, { opacity: fadeAnim }]}>
          {/**
           * LEARNING: Animated.View (PHASE 7)
           * - Special View that can be animated
           * - opacity: fadeAnim animates from 0 to 1
           * - Wraps the entire content area
           *
           * Style breakdown:
           * - styles.animatedContainer: flex: 1 (fill space)
           * - { opacity: fadeAnim }: Animated opacity value
           *
           * How opacity animation works:
           * - fadeAnim = 0: Completely transparent (invisible)
           * - fadeAnim = 0.5: Half transparent
           * - fadeAnim = 1: Fully opaque (visible)
           * - Animation smoothly goes from 0 → 1
           *
           * WHY Animated.View not regular View?
           * - Regular View can't animate efficiently
           * - Animated.View optimized for animations
           * - Can use native driver (60 FPS smooth)
           */}
          <FlatList
            data={filteredNotes}
            renderItem={renderNoteCard}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={renderEmptyState}
            refreshing={refreshing}
            onRefresh={handleRefresh}
          />
          {/**
           * LEARNING: Pull-to-refresh props (PHASE 7)
           * - refreshing={refreshing}: Shows spinner when true
           * - onRefresh={handleRefresh}: Called when user pulls down
           *
           * How it works:
           * 1. User pulls down on list (gesture)
           * 2. FlatList detects pull gesture
           * 3. Calls onRefresh (handleRefresh)
           * 4. handleRefresh sets refreshing=true
           * 5. Spinner appears at top of list
           * 6. handleRefresh does work (wait 1 second)
           * 7. handleRefresh sets refreshing=false
           * 8. Spinner disappears
           *
           * Native features:
           * - iOS: Shows native spinner
           * - Android: Shows Material Design spinner
           * - Automatic gesture detection
           * - Built into FlatList!
           */}
        </Animated.View>
      )}
      {/**
       * LEARNING: FlatList - Performance-optimized list
       *
       * WHY FlatList instead of map()?
       * - Virtualization: Only renders visible items (fast with 1000s of items)
       * - Built-in optimizations for scrolling
       * - Memory efficient
       *
       * PROPS:
       * - data={notes}: Array of items to display
       * - renderItem={renderNoteCard}: Function to render each item
       * - keyExtractor={(item) => item.id}: Unique key for each item
       *   WHY? React needs keys to track which items changed
       * - contentContainerStyle: Styling for the scrollable content
       * - ListEmptyComponent: What to show when array is empty
       *
       * LEARNING: keyExtractor
       * - Takes an item, returns a unique string (the ID)
       * - (item) => item.id is arrow function shorthand for:
       *   function(item) { return item.id; }
       * - WHY unique keys? React performance - knows what changed
       */}

      {/* Floating Action Button (FAB) */}
      <TouchableOpacity style={styles.fab} onPress={handleAddNote} activeOpacity={0.8}>
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
      {/**
       * LEARNING: FAB with press feedback (PHASE 7)
       * - activeOpacity={0.8}: Subtle feedback (20% fade)
       * - Slightly higher than cards (0.7) because FAB is prominent
       * - User feels click without too much fade
       * - Professional mobile pattern
       */}
      {/**
       * LEARNING: Floating Action Button (FAB)
       * - Positioned absolutely at bottom right
       * - Always visible while scrolling
       * - Primary action button (add new note)
       *
       * WHY FAB?
       * - Common mobile pattern for main action
       * - Easy to reach with thumb
       * - Visually prominent
       *
       * LEARNING: position: 'absolute'
       * - Removes from normal flow
       * - Positioned relative to parent
       * - Uses bottom, right, top, left properties
       * - Here: bottom: 24, right: 24 = 24px from edges
       */}
    </View>
  );
};

/**
 * STYLES - How the screen looks
 */
const styles = StyleSheet.create({
  container: {
    flex: 1, // Take up full screen height
    backgroundColor: colors.background, // Light gray background
  },
  /**
   * LEARNING: flex: 1
   * - In React Native, flex: 1 means "fill available space"
   * - Container with flex: 1 fills the screen
   * - Child with flex: 1 fills the container
   */

  animatedContainer: {
    flex: 1, // Fill available space
  },
  /**
   * LEARNING: Animated container (PHASE 7)
   * - flex: 1 fills space below header/filters
   * - Wraps FlatList for animation
   * - Opacity animated via inline style
   * - Simple container, animation in { opacity: fadeAnim }
   */

  header: {
    backgroundColor: colors.cardBackground, // White background
    padding: 20,
    paddingTop: 60, // Extra padding for status bar (battery, time, etc.)
    // Shadow for depth
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  /**
   * LEARNING: paddingTop: 60
   * - WHY? Status bar on phones (battery, time)
   * - Later we'll use SafeAreaView for this (automatic)
   * - Different phones have different safe areas (iPhone notch, etc.)
   */

  headerTitle: {
    fontSize: 32, // Large, prominent
    fontWeight: 'bold', // 700 weight
    color: colors.textPrimary, // Almost black
    marginBottom: 4,
  },

  headerSubtitle: {
    fontSize: 14,
    color: colors.textSecondary, // Gray
  },

  filterContainer: {
    backgroundColor: colors.cardBackground,
    padding: 16,
    paddingTop: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  /**
   * LEARNING: Filter container styling (PHASE 6 NEW)
   * - White background matches header
   * - Padding for spacing
   * - Border at bottom separates from content
   * - Contains SearchBar and category buttons
   */

  categoryFilters: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 8,
  },
  /**
   * LEARNING: Category filters layout
   * - flexDirection: 'row': Horizontal layout
   * - marginTop: 12: Space from SearchBar
   * - gap: 8: Space between buttons
   * - Buttons flow left to right
   */

  categoryFilterButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  /**
   * LEARNING: Filter button base style
   * - Pill shape (borderRadius: 16)
   * - Light gray border
   * - Light background
   * - Inactive/default state
   */

  categoryFilterButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  /**
   * LEARNING: Active filter button
   * - Blue background when selected
   * - Blue border when selected
   * - Applied with: style={[base, active && activeStyle]}
   * - Overrides base colors
   */

  categoryFilterText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },

  categoryFilterTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  /**
   * LEARNING: Filter button text
   * - Base: Gray text, medium weight
   * - Active: White text, bold
   * - Matches button state
   */

  listContent: {
    padding: 16, // Padding around the list
  },
  /**
   * LEARNING: contentContainerStyle vs style
   * - style: Affects the FlatList container (outer)
   * - contentContainerStyle: Affects the scrollable content (inner)
   * - WHY different? Scrolling needs special handling
   */

  emptyContainer: {
    alignItems: 'center', // Center horizontally
    justifyContent: 'center', // Center vertically
    paddingTop: 60, // Space from top
  },

  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  /**
   * LEARNING: Empty state icon (PHASE 7)
   * - Large emoji icon (64px)
   * - Visual interest
   * - Context-aware (🔍 search, 📁 category, 📝 no notes)
   * - Makes empty state friendly, not boring
   */

  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 8,
  },

  emptySubtext: {
    fontSize: 14,
    color: colors.textLight,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  /**
   * LEARNING: Empty state text improvements (PHASE 7)
   * - textAlign: 'center': Center the text
   * - paddingHorizontal: 32: Padding on sides
   * - Ensures long text doesn't touch edges
   * - Better readability
   */

  loadingContainer: {
    flex: 1, // Take up remaining space
    justifyContent: 'center', // Center vertically
    alignItems: 'center', // Center horizontally
    paddingTop: 60, // Space from header
  },
  /**
   * LEARNING: Loading container styling (PHASE 4 NEW)
   * - flex: 1 fills available space
   * - justifyContent + alignItems centers content
   * - Same pattern as emptyContainer
   *
   * WHY center?
   * - Loading indicator should be in middle of screen
   * - Easy to see regardless of screen size
   * - Professional loading UX
   */

  loadingText: {
    marginTop: 12, // Space above text
    fontSize: 16,
    color: colors.textSecondary,
  },
  /**
   * LEARNING: Loading text styling
   * - marginTop separates from spinner
   * - Gray color (not too prominent)
   * - Readable size
   */

  fab: {
    position: 'absolute', // Position independently from other elements
    bottom: 24, // 24px from bottom of screen
    right: 24, // 24px from right of screen
    width: 56, // Standard FAB size
    height: 56,
    borderRadius: 28, // Half of width/height for perfect circle
    backgroundColor: colors.primary, // Blue background
    justifyContent: 'center', // Center icon vertically
    alignItems: 'center', // Center icon horizontally
    // Shadow for iOS (makes it float)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    // Shadow for Android
    elevation: 8,
  },
  /**
   * LEARNING: Absolute positioning
   * - position: 'absolute' removes from normal flow
   * - Uses top, right, bottom, left for positioning
   * - Positioned relative to nearest positioned ancestor (container)
   * - Here: positioned relative to container View (full screen)
   *
   * LEARNING: Creating a circle
   * - width: 56, height: 56 (same size)
   * - borderRadius: 28 (half the width/height)
   * - Result: perfect circle
   *
   * LEARNING: Centering content
   * - justifyContent: 'center' → vertical centering
   * - alignItems: 'center' → horizontal centering
   * - Flexbox is default layout, so these work
   */

  fabIcon: {
    fontSize: 32, // Large + icon
    color: '#FFFFFF', // White color
    lineHeight: 32, // Match fontSize to center vertically
  },
  /**
   * LEARNING: lineHeight for vertical centering
   * - When lineHeight === fontSize, text centers nicely
   * - WHY? Removes extra line spacing
   */
});

/**
 * LEARNING: Default export
 * - export default HomeScreen means this is the main export
 * - Import with: import HomeScreen from './HomeScreen'
 * - vs named export: export const HomeScreen (import with {})
 */
export default HomeScreen;

/**
 * PHASE 1 & 2 RECAP - What we learned:
 *
 * PHASE 1:
 * 1. FlatList for performance lists
 * 2. renderItem pattern for list rendering
 * 3. keyExtractor for unique keys
 * 4. Empty state for better UX
 * 5. Container/content styling patterns
 * 6. Event handlers (handleNotePress)
 * 7. Passing functions as props
 * 8. Ternary operator for conditional text
 * 9. Component composition (using NoteCard inside HomeScreen)
 *
 * PHASE 2 (NEW):
 * 1. Navigation prop - Received from React Navigation
 * 2. Type-safe navigation - HomeScreenNavigationProp
 * 3. navigation.navigate() - Moving between screens
 * 4. Passing params - { noteId: note.id }
 * 5. Floating Action Button (FAB) - Primary action
 * 6. Absolute positioning - FAB floats over content
 * 7. Navigation flow - Home → AddNote → back to Home
 *
 * NEXT PHASE: We'll add state management with useState and real CRUD operations!
 */
