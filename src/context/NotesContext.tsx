/**
 * NOTES CONTEXT - Global state management for notes
 *
 * LEARNING: What is Context?
 * - React's built-in global state management
 * - Solves "prop drilling" problem
 * - Makes state accessible anywhere in component tree
 * - No need to pass props through every component
 *
 * PHASE 4 PROBLEM:
 * - HomeScreen has state and functions
 * - AddNoteScreen needs those functions
 * - We passed them through navigation params (hacky with 'as any')
 * - TypeScript wasn't happy
 *
 * PHASE 5 SOLUTION:
 * - Create global NotesContext
 * - Any component can access notes and functions
 * - No prop drilling
 * - Type-safe
 * - Professional pattern
 */

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { Alert } from 'react-native';
import { Note, Category } from '../types';
import { loadNotes, saveNotes } from '../services/storage';
import { generateId } from '../utils/helpers';

/**
 * LEARNING: Import breakdown
 * - createContext: Creates a context object
 * - useState, useEffect: Hooks we've used before
 * - ReactNode: TypeScript type for children components
 * - Note, Category: Our custom types
 * - Storage functions: Load/save notes
 * - generateId: Create unique IDs
 */

/**
 * LEARNING: Defining Context Type
 *
 * This interface describes what's available in the context
 * - State values: notes, isLoading
 * - Functions: addNote, updateNote, deleteNote
 *
 * WHY define this?
 * - TypeScript knows what's available
 * - Autocomplete when using context
 * - Catches errors if we forget something
 */
interface NotesContextType {
  // State values
  notes: Note[];          // Array of notes
  isLoading: boolean;     // Loading state

  // CRUD functions
  addNote: (title: string, content: string, category: Category) => void;
  updateNote: (id: string, title: string, content: string, category: Category) => void;
  deleteNote: (id: string) => void;
}

/**
 * LEARNING: Creating the Context
 *
 * createContext<Type>(defaultValue)
 * - Type: NotesContextType (what the context contains)
 * - defaultValue: undefined (we'll provide real value in Provider)
 *
 * WHY undefined?
 * - We don't have real values yet
 * - Provider will supply actual values
 * - Using context outside Provider will error (good - helps catch bugs!)
 */
export const NotesContext = createContext<NotesContextType | undefined>(undefined);

/**
 * LEARNING: Why '| undefined'?
 * - Context might be used outside Provider (mistake)
 * - undefined catches this error
 * - Our custom hook will handle the undefined check
 * - Forces proper usage
 */

/**
 * LEARNING: Provider Props
 *
 * Provider wraps other components (children)
 * - children: The components inside the provider
 * - ReactNode: TypeScript type for any React content
 */
interface NotesProviderProps {
  children: ReactNode;
}

/**
 * LEARNING: What is ReactNode?
 * - Any valid React content
 * - Could be: JSX elements, strings, numbers, null, arrays, fragments
 * - Example: <App /> is ReactNode
 * - Example: "Hello" is ReactNode
 * - Example: [<Header />, <Body />] is ReactNode
 */

/**
 * NOTES PROVIDER - Provides notes state to entire app
 *
 * LEARNING: Provider Pattern
 * - Component that holds state
 * - Wraps other components (children)
 * - Makes state available to all children
 * - Children access via useContext hook
 *
 * This is the SAME logic from HomeScreen Phase 4
 * But now it's in a provider, accessible globally!
 */
export const NotesProvider = ({ children }: NotesProviderProps) => {
  /**
   * STATE - Same as HomeScreen Phase 4
   * - notes: Array of notes (starts empty, loads from storage)
   * - isLoading: Tracks loading state
   */
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * LOADING EFFECT - Same as HomeScreen Phase 4
   * Runs once on mount, loads notes from AsyncStorage
   */
  useEffect(() => {
    const loadNotesFromStorage = async () => {
      try {
        console.log('Loading notes from storage...');
        const loadedNotes = await loadNotes();
        setNotes(loadedNotes);
        console.log(`Loaded ${loadedNotes.length} notes`);
      } catch (error) {
        console.error('Failed to load notes:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadNotesFromStorage();
  }, []);

  /**
   * SAVING EFFECT - Same as HomeScreen Phase 4
   * Runs whenever notes change, saves to AsyncStorage
   */
  useEffect(() => {
    if (isLoading) return; // Don't save during initial load

    const saveNotesToStorage = async () => {
      console.log(`Saving ${notes.length} notes to storage...`);
      await saveNotes(notes);
      console.log('Notes saved successfully');
    };

    saveNotesToStorage();
  }, [notes, isLoading]);

  /**
   * CRUD FUNCTIONS - Same as HomeScreen Phase 3
   * Now these will be accessible globally!
   */

  /**
   * CREATE - Add a new note
   */
  const addNote = (title: string, content: string, category: Category) => {
    const newNote: Note = {
      id: generateId(),
      title,
      content,
      category,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setNotes([...notes, newNote]);
    console.log('Note added:', newNote);
  };

  /**
   * UPDATE - Modify an existing note
   */
  const updateNote = (
    id: string,
    title: string,
    content: string,
    category: Category
  ) => {
    setNotes(
      notes.map((note) =>
        note.id === id
          ? {
              ...note,
              title,
              content,
              category,
              updatedAt: new Date().toISOString(),
            }
          : note
      )
    );

    console.log('Note updated:', id);
  };

  /**
   * DELETE - Remove a note
   */
  const deleteNote = (id: string) => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setNotes(notes.filter((note) => note.id !== id));
            console.log('Note deleted:', id);
          },
        },
      ]
    );
  };

  /**
   * LEARNING: Context Value
   *
   * This object contains everything we want to share
   * - State: notes, isLoading
   * - Functions: addNote, updateNote, deleteNote
   *
   * Any component can access these via useContext!
   */
  const value: NotesContextType = {
    notes,
    isLoading,
    addNote,
    updateNote,
    deleteNote,
  };

  /**
   * LEARNING: Provider Component Return
   *
   * NotesContext.Provider:
   * - Wraps children components
   * - Passes value to all children
   * - Children can access via useContext(NotesContext)
   *
   * Syntax: <Context.Provider value={...}>
   */
  return (
    <NotesContext.Provider value={value}>
      {children}
    </NotesContext.Provider>
  );
  /**
   * LEARNING: How this works
   *
   * 1. App.tsx wraps everything with NotesProvider
   * 2. NotesProvider creates state and functions
   * 3. Passes them via value prop
   * 4. Any child component can use useContext(NotesContext)
   * 5. Gets access to notes, isLoading, functions
   * 6. No prop drilling needed!
   *
   * Component Tree:
   * <NotesProvider>           ← Provides: notes, functions
   *   <App>
   *     <HomeScreen />         ← Can access via useContext
   *     <AddNoteScreen />      ← Can access via useContext
   *   </App>
   * </NotesProvider>
   */
};

/**
 * PHASE 5 SUMMARY - What we built:
 *
 * 1. NotesContextType interface:
 *    - Defines what's in the context
 *    - Type safety
 *
 * 2. NotesContext:
 *    - Created with createContext
 *    - Holds undefined initially
 *
 * 3. NotesProvider:
 *    - Component that holds state
 *    - Has all CRUD functions
 *    - Wraps children
 *    - Provides value to children
 *
 * 4. Benefits:
 *    - No prop drilling
 *    - Type-safe
 *    - Clean architecture
 *    - Easy to use
 *
 * NEXT: Create custom hook to use this context easily!
 */
