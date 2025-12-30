/**
 * USE NOTES HOOK - Custom hook for accessing notes context
 *
 * LEARNING: What is a custom hook?
 * - Function that uses React hooks
 * - Starts with 'use' (convention)
 * - Encapsulates reusable logic
 * - Can be used in any component
 *
 * WHY create this?
 * - Makes using NotesContext easier
 * - Provides helpful error messages
 * - Cleaner than useContext everywhere
 * - Ensures context is used correctly
 *
 * BEFORE (without custom hook):
 * const context = useContext(NotesContext);
 * if (!context) throw new Error('...');
 * const { notes, addNote } = context;
 *
 * AFTER (with custom hook):
 * const { notes, addNote } = useNotes();
 */

import { useContext } from 'react';
import { NotesContext } from '../context/NotesContext';

/**
 * LEARNING: Import breakdown
 * - useContext: React hook to access context
 * - NotesContext: Our context we created
 */

/**
 * Custom hook to access NotesContext
 *
 * LEARNING: Custom Hook Pattern
 * - Uses useContext internally
 * - Checks if context exists
 * - Throws error if used outside Provider
 * - Returns context value (notes, functions)
 *
 * @returns NotesContext value (notes, isLoading, CRUD functions)
 * @throws Error if used outside NotesProvider
 */
export const useNotes = () => {
  /**
   * LEARNING: useContext hook
   * - Takes a context object (NotesContext)
   * - Returns the value from nearest Provider above
   * - If no Provider, returns default value (undefined)
   *
   * How it works:
   * 1. Component calls useNotes()
   * 2. useContext looks up the component tree
   * 3. Finds NotesContext.Provider
   * 4. Returns the value prop from that Provider
   * 5. Component gets { notes, isLoading, addNote, ... }
   */
  const context = useContext(NotesContext);

  /**
   * LEARNING: Error checking
   * - context is undefined if no Provider found
   * - This means developer forgot to wrap app with NotesProvider
   * - Throw helpful error message
   *
   * WHY throw error?
   * - Fails fast (catches mistakes immediately)
   * - Clear error message (easy to debug)
   * - Better than undefined errors later
   */
  if (context === undefined) {
    throw new Error(
      'useNotes must be used within a NotesProvider. ' +
      'Did you forget to wrap your app with <NotesProvider>?'
    );
    /**
     * LEARNING: Helpful error messages
     * - Tell developer what's wrong
     * - Suggest how to fix it
     * - Include context name for clarity
     *
     * Example error in console:
     * "useNotes must be used within a NotesProvider.
     *  Did you forget to wrap your app with <NotesProvider>?"
     *
     * This immediately tells developer:
     * 1. Where the problem is (useNotes hook)
     * 2. What's wrong (no Provider)
     * 3. How to fix (wrap with NotesProvider)
     */
  }

  /**
   * Context exists, return it
   * - TypeScript knows context is NotesContextType (not undefined)
   * - Component gets full type safety
   * - Autocomplete for all properties
   */
  return context;
};

/**
 * LEARNING: How to use this hook in components
 *
 * Before (Phase 4 - with local state):
 * ```typescript
 * const HomeScreen = () => {
 *   const [notes, setNotes] = useState([]);
 *   const [isLoading, setIsLoading] = useState(true);
 *
 *   const addNote = (...) => { ... };
 *   const updateNote = (...) => { ... };
 *   // etc...
 * };
 * ```
 *
 * After (Phase 5 - with context):
 * ```typescript
 * const HomeScreen = () => {
 *   const { notes, isLoading, addNote, updateNote, deleteNote } = useNotes();
 *   // That's it! No state management needed here!
 * };
 * ```
 *
 * Benefits:
 * 1. Much cleaner code
 * 2. Same state across all components
 * 3. No prop drilling
 * 4. Type-safe
 */

/**
 * LEARNING: Custom Hook Best Practices
 *
 * 1. Start with 'use' prefix:
 *    - useNotes, useAuth, useTheme, etc.
 *    - React enforces this convention
 *    - Tools like ESLint check hooks rules
 *
 * 2. Return consistent data:
 *    - Always same shape
 *    - TypeScript helps enforce this
 *
 * 3. Error handling:
 *    - Check for misuse
 *    - Throw helpful errors
 *    - Fail fast
 *
 * 4. Documentation:
 *    - Explain what it does
 *    - Show usage examples
 *    - Mention requirements (needs Provider)
 */

/**
 * LEARNING: Why Custom Hooks Are Powerful
 *
 * Without custom hooks:
 * ```typescript
 * // Every component needs this boilerplate
 * const context = useContext(NotesContext);
 * if (!context) {
 *   throw new Error('useNotes must be used within NotesProvider');
 * }
 * const { notes } = context;
 * ```
 *
 * With custom hooks:
 * ```typescript
 * // One line!
 * const { notes } = useNotes();
 * ```
 *
 * Benefits:
 * - DRY (Don't Repeat Yourself)
 * - Consistent error handling
 * - Easier to refactor
 * - Cleaner component code
 */

/**
 * PHASE 5 KEY CONCEPT - Context + Custom Hook Pattern
 *
 * This is THE standard pattern in React:
 *
 * 1. Create Context:
 *    export const MyContext = createContext(undefined);
 *
 * 2. Create Provider:
 *    export const MyProvider = ({ children }) => {
 *      const [state, setState] = useState(...);
 *      return <MyContext.Provider value={{ state }}>{children}</MyContext.Provider>;
 *    };
 *
 * 3. Create Custom Hook:
 *    export const useMyContext = () => {
 *      const context = useContext(MyContext);
 *      if (!context) throw new Error('...');
 *      return context;
 *    };
 *
 * 4. Use Everywhere:
 *    const { state } = useMyContext();
 *
 * You'll see this pattern in:
 * - React Router (useNavigate, useParams)
 * - Redux (useSelector, useDispatch)
 * - React Query (useQuery, useMutation)
 * - Every major React library!
 */

/**
 * EXAMPLE USAGE IN COMPONENTS:
 *
 * HomeScreen:
 * ```typescript
 * const HomeScreen = () => {
 *   const { notes, isLoading, deleteNote } = useNotes();
 *
 *   return (
 *     <FlatList
 *       data={notes}
 *       renderItem={({ item }) => (
 *         <NoteCard note={item} onDelete={() => deleteNote(item.id)} />
 *       )}
 *     />
 *   );
 * };
 * ```
 *
 * AddNoteScreen:
 * ```typescript
 * const AddNoteScreen = ({ navigation, route }) => {
 *   const { addNote, updateNote } = useNotes();
 *   const [title, setTitle] = useState('');
 *   const [content, setContent] = useState('');
 *
 *   const handleSave = () => {
 *     if (isEditing) {
 *       updateNote(noteId, title, content, category);
 *     } else {
 *       addNote(title, content, category);
 *     }
 *     navigation.goBack();
 *   };
 *
 *   return (
 *     // Form UI...
 *   );
 * };
 * ```
 *
 * Benefits:
 * - No 'as any' type assertions
 * - No passing functions through navigation
 * - Type-safe access everywhere
 * - Clean, readable code
 */
