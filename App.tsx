/**
 * APP.TSX - Root component of the application
 *
 * LEARNING: App Component
 * - This is the ENTRY POINT of your React Native app
 * - Everything starts here
 * - Think of it as the main() function in other languages
 *
 * PHASE 2 UPDATE: Now uses AppNavigator for screen management
 * PHASE 5 UPDATE: Now wrapped with NotesProvider for global state
 * Flow: index.js → App.tsx → Providers → AppNavigator → Screens
 */

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { NotesProvider } from './src/context/NotesContext';

/**
 * LEARNING: Import updates for Phase 5
 * - Added: NotesProvider (provides global state to all components)
 *
 * WHY add NotesProvider?
 * - Makes notes state and CRUD functions available everywhere
 * - No prop drilling through navigation
 * - Clean, professional state management
 */

/**
 * LEARNING: What is SafeAreaProvider?
 * - Wraps app to handle safe areas (notches, home indicators)
 * - Prevents content from appearing under status bar or home indicator
 * - Provides context to child components
 * - WHY? Different phones have different safe areas (iPhone notch, etc.)
 */

function App() {
  /**
   * LEARNING: App component evolution
   * - No longer renders screens directly
   * - AppNavigator handles all screen rendering
   * - NotesProvider provides global state
   * - Cleaner separation of concerns
   *
   * PHASE 1: App → HomeScreen
   * PHASE 2: App → AppNavigator → Screens
   * PHASE 5: App → SafeAreaProvider → NotesProvider → AppNavigator → Screens
   */

  return (
    <SafeAreaProvider>
      {/**
       * LEARNING: SafeAreaProvider (outermost wrapper)
       * - Handles safe areas (notches, home indicators)
       * - Must be outside NavigationContainer
       * - Provides safe area context to all children
       */}

      <NotesProvider>
        {/**
         * LEARNING: NotesProvider (PHASE 5 NEW!)
         * - Provides global state to all screens
         * - Contains notes array, isLoading, CRUD functions
         * - Any child component can use useNotes() hook
         * - Handles AsyncStorage persistence automatically
         *
         * PROVIDER PATTERN:
         * - Wraps children with context
         * - Children can access via useContext or custom hook
         * - One source of truth for entire app
         *
         * WHY wrap AppNavigator?
         * - Makes notes available to ALL screens
         * - HomeScreen gets { notes, isLoading, deleteNote }
         * - AddNoteScreen gets { notes, addNote, updateNote }
         * - No prop drilling through navigation!
         *
         * Component Tree (Phase 5):
         * <SafeAreaProvider>           ← Safe areas
         *   <NotesProvider>             ← Global state ✨ NEW
         *     <AppNavigator>            ← Navigation
         *       <HomeScreen />          ← Uses useNotes()
         *       <AddNoteScreen />       ← Uses useNotes()
         *     </AppNavigator>
         *   </NotesProvider>
         * </SafeAreaProvider>
         */}

        <AppNavigator />
        {/**
         * LEARNING: AppNavigator
         * - Contains NavigationContainer
         * - Defines all screens (Home, AddNote)
         * - Handles all navigation logic
         * - Configures headers and transitions
         *
         * Now all screens inside can use useNotes()!
         * - HomeScreen: const { notes, deleteNote } = useNotes();
         * - AddNoteScreen: const { addNote, updateNote } = useNotes();
         */}
      </NotesProvider>
    </SafeAreaProvider>
  );
}

/**
 * LEARNING: Default export
 * - Makes App available to other files (specifically index.js)
 * - index.js imports this and registers it with React Native
 * - Only ONE default export per file allowed
 */
export default App;

/**
 * LEARNING: App Flow Summary (Phase 5)
 *
 * 1. React Native starts → reads index.js
 * 2. index.js imports App from App.tsx
 * 3. App.tsx renders SafeAreaProvider
 * 4. Inside provider, renders NotesProvider (NEW! ✨)
 * 5. NotesProvider creates global state and CRUD functions
 * 6. Inside NotesProvider, renders AppNavigator
 * 7. AppNavigator creates NavigationContainer and Stack.Navigator
 * 8. Stack.Navigator renders initial screen (HomeScreen)
 * 9. HomeScreen calls useNotes() → gets notes, deleteNote
 * 10. HomeScreen renders header, FlatList (with notes from context), and FAB
 * 11. User taps FAB → navigates to AddNoteScreen
 * 12. AddNoteScreen calls useNotes() → gets addNote, updateNote
 * 13. User fills form → presses Save → addNote updates context
 * 14. Context updates global state → ALL components re-render
 * 15. User goes back → HomeScreen shows new note automatically!
 *
 * Component Tree (Phase 5):
 * App
 *  └── SafeAreaProvider
 *      └── NotesProvider ✨ NEW (Global State)
 *          └── AppNavigator
 *              └── NavigationContainer
 *                  └── Stack.Navigator
 *                      ├── HomeScreen (initial)
 *                      │   ├── useNotes() → { notes, isLoading, deleteNote }
 *                      │   ├── Header
 *                      │   ├── FlatList
 *                      │   │   └── NoteCard (×N)
 *                      │   └── FAB (+)
 *                      │
 *                      └── AddNoteScreen (pushed on navigation)
 *                          ├── useNotes() → { notes, addNote, updateNote }
 *                          ├── KeyboardAvoidingView
 *                          └── ScrollView
 *                              ├── Title Input
 *                              ├── Category Buttons
 *                              ├── Content Input
 *                              └── Save Button
 *
 * PHASE 5 KEY ACHIEVEMENTS:
 * ✅ Context API for global state management
 * ✅ Custom useNotes() hook for clean access
 * ✅ No prop drilling - any component can access state
 * ✅ Type-safe context (no 'as any' needed!)
 * ✅ Automatic state synchronization across all components
 * ✅ Centralized CRUD operations in NotesContext
 * ✅ AsyncStorage persistence handled in one place
 * ✅ Professional, maintainable architecture
 *
 * PHASE 5 BENEFITS:
 * - HomeScreen: ~200 lines → ~100 lines (50% reduction!)
 * - AddNoteScreen: No more 'as any' type assertions
 * - App.tsx: One provider wraps everything
 * - Clean, professional React pattern used by all major apps
 *
 * NEXT PHASES (Future):
 * - Phase 6: Search and filtering
 * - Phase 7: Polish and animations
 */
