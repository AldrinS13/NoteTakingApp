/**
 * STORAGE SERVICE - AsyncStorage wrapper for data persistence
 *
 * LEARNING: What is AsyncStorage?
 * - Key-value storage system for React Native
 * - Like localStorage in web browsers
 * - Data persists even after app closes
 * - Asynchronous (non-blocking)
 * - Stores strings only (must serialize objects)
 *
 * WHY create a service wrapper?
 * - Centralize storage logic
 * - Easier error handling
 * - Can swap storage solutions later
 * - Type-safe functions
 * - Reusable across the app
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Note } from '../types';

/**
 * LEARNING: Import AsyncStorage
 * - @ prefix means scoped package (@react-native-async-storage)
 * - Default export (import AsyncStorage, not { AsyncStorage })
 */

/**
 * Storage keys as constants
 * WHY constants?
 * - Prevents typos ('notes' vs 'note')
 * - Single source of truth
 * - Easy to change later
 * - Autocomplete support
 */
const STORAGE_KEYS = {
  NOTES: '@notes_storage_key', // @ prefix is convention for AsyncStorage keys
};

/**
 * LEARNING: Storage key naming convention
 * - Prefix with @ to avoid conflicts
 * - Use descriptive names
 * - Often include app name: @myapp:notes
 * - Here we use: @notes_storage_key
 */

/**
 * Load notes from storage
 *
 * LEARNING: Async function
 * - 'async' keyword makes function return a Promise
 * - Allows use of 'await' inside
 * - Returns Promise<Note[]> (array of notes or empty array)
 *
 * @returns Promise that resolves to array of notes
 */
export const loadNotes = async (): Promise<Note[]> => {
  /**
   * LEARNING: Promise<Note[]>
   * - Promise: Value that will be available in the future
   * - <Note[]>: TypeScript generic - specifies what the Promise contains
   * - Means: "This function returns a Promise that will eventually give you Note[]"
   */

  try {
    /**
     * LEARNING: try-catch block
     * - try: Code that might fail
     * - catch: Code to run if it fails
     * - WHY? AsyncStorage can fail (permissions, corrupted data, etc.)
     */

    /**
     * LEARNING: await keyword
     * - Pauses execution until Promise resolves
     * - Can only use inside async functions
     * - Makes async code look synchronous (easier to read)
     *
     * Without await:
     * const promise = AsyncStorage.getItem(key); // Returns Promise
     * promise.then(data => ...) // Use .then() to get value
     *
     * With await:
     * const data = await AsyncStorage.getItem(key); // Waits and gets value
     */
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.NOTES);
    /**
     * LEARNING: What AsyncStorage.getItem() does
     * - Takes a key (string)
     * - Returns Promise<string | null>
     * - null means no data stored for that key
     * - string contains the stored data
     *
     * Flow:
     * 1. Call getItem with key
     * 2. React Native asks the OS for stored data
     * 3. OS reads from disk/storage
     * 4. Data returned as string (or null if not found)
     */

    /**
     * LEARNING: Null checking
     * - jsonValue can be string or null
     * - Must check before parsing
     * - If null, return empty array
     */
    if (jsonValue !== null) {
      /**
       * LEARNING: JSON.parse()
       * - Converts JSON string to JavaScript object/array
       * - Opposite of JSON.stringify()
       * - Can throw error if string is not valid JSON
       *
       * Example:
       * const str = '[{"id":"1","title":"Note"}]';
       * const arr = JSON.parse(str);
       * // arr is now an actual array you can use
       */
      const notes: Note[] = JSON.parse(jsonValue);
      console.log(`Loaded ${notes.length} notes from storage`);
      return notes;
    }

    /**
     * If jsonValue is null (no data stored), return empty array
     */
    console.log('No notes found in storage, returning empty array');
    return [];

  } catch (error) {
    /**
     * LEARNING: Error handling
     * - catch receives the error object
     * - error could be from:
     *   1. AsyncStorage.getItem() failing
     *   2. JSON.parse() failing (corrupted data)
     *   3. Other unexpected issues
     */
    console.error('Error loading notes from storage:', error);

    /**
     * LEARNING: Graceful degradation
     * - Don't crash the app on storage errors
     * - Return empty array as fallback
     * - User can start fresh (better than crash!)
     */
    return [];
  }
};

/**
 * Save notes to storage
 *
 * LEARNING: Async function with parameter
 * - Takes notes array
 * - Saves to storage
 * - Returns Promise<void> (nothing, just succeeds or fails)
 *
 * @param notes - Array of notes to save
 */
export const saveNotes = async (notes: Note[]): Promise<void> => {
  /**
   * LEARNING: Promise<void>
   * - void means "no return value"
   * - Promise<void> means "async operation that doesn't return anything"
   * - Just need to know if it succeeded (await) or failed (catch)
   */

  try {
    /**
     * LEARNING: JSON.stringify()
     * - Converts JavaScript object/array to JSON string
     * - Required because AsyncStorage only stores strings
     * - Opposite of JSON.parse()
     *
     * Example:
     * const notes = [{ id: '1', title: 'Note' }];
     * const str = JSON.stringify(notes);
     * // str = '[{"id":"1","title":"Note"}]'
     */
    const jsonValue = JSON.stringify(notes);

    /**
     * LEARNING: await AsyncStorage.setItem()
     * - First param: key (string)
     * - Second param: value (string)
     * - Returns Promise<void>
     * - await pauses until save completes
     *
     * Flow:
     * 1. Stringify notes to JSON
     * 2. Call setItem with key and JSON string
     * 3. React Native tells OS to save data
     * 4. OS writes to disk/storage
     * 5. Promise resolves when complete
     */
    await AsyncStorage.setItem(STORAGE_KEYS.NOTES, jsonValue);

    console.log(`Saved ${notes.length} notes to storage`);
  } catch (error) {
    /**
     * LEARNING: Error logging vs throwing
     * - console.error: Log the error for debugging
     * - Don't throw: Allow app to continue
     * - User might lose changes, but app doesn't crash
     *
     * Production apps might:
     * - Show error message to user
     * - Retry the save
     * - Send error to logging service
     */
    console.error('Error saving notes to storage:', error);
  }
};

/**
 * Clear all notes from storage
 *
 * LEARNING: Useful for testing or "reset app" feature
 * - Removes the notes key completely
 * - Different from saving empty array
 */
export const clearNotes = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.NOTES);
    console.log('Cleared all notes from storage');
  } catch (error) {
    console.error('Error clearing notes from storage:', error);
  }
};

/**
 * PHASE 4 KEY CONCEPTS SUMMARY:
 *
 * 1. AsyncStorage:
 *    - Key-value storage for React Native
 *    - Asynchronous (non-blocking)
 *    - Persists data between app launches
 *
 * 2. Async/Await:
 *    - async: Makes function return Promise
 *    - await: Waits for Promise to resolve
 *    - Cleaner than .then() chains
 *
 * 3. JSON Serialization:
 *    - JSON.stringify(): Object → String
 *    - JSON.parse(): String → Object
 *    - Required for storage (only accepts strings)
 *
 * 4. Error Handling:
 *    - try-catch for async operations
 *    - Graceful degradation (return empty array)
 *    - Don't crash on storage errors
 *
 * 5. Service Pattern:
 *    - Wrap AsyncStorage in helper functions
 *    - Centralize storage logic
 *    - Easier to maintain and test
 */

/**
 * HOW TO USE THESE FUNCTIONS:
 *
 * // Load notes when app starts
 * const notes = await loadNotes();
 * // notes is Note[] (might be empty)
 *
 * // Save notes after changes
 * await saveNotes(updatedNotes);
 *
 * // Clear all notes
 * await clearNotes();
 *
 * All functions handle errors internally, so safe to use!
 */
