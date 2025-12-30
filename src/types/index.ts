/**
 * TYPE DEFINITIONS - The blueprint for our data structures
 *
 * WHY TypeScript?
 * - Catches errors BEFORE running the app (typos, wrong data types)
 * - Autocomplete in your editor (IntelliSense)
 * - Self-documenting code (you know what properties exist)
 * - Easier refactoring (change a type, see all errors immediately)
 */

/**
 * LEARNING: Type vs Interface
 * - 'type' is more flexible (can be unions, primitives)
 * - 'interface' is better for object shapes (can be extended)
 * - For simple unions like Category, we use 'type'
 */
export type Category = 'Personal' | 'Work' | 'Ideas' | 'Todo';
// This means: Category can ONLY be one of these four strings
// TypeScript will error if you try to use 'School' (typo protection!)

/**
 * LEARNING: Interface
 * An interface is like a contract - it defines what properties an object MUST have
 * Think of it as a blueprint for building objects
 */
export interface Note {
  /**
   * id: Unique identifier for each note
   * - type: string (we'll use timestamp-based IDs like '1735531200000-0.123')
   * - WHY string not number?: Easier to work with, can include random component
   */
  id: string;

  /**
   * title: The note's headline
   * - type: string (required - no ? mark means this MUST exist)
   */
  title: string;

  /**
   * content: The main body of the note
   * - type: string (required)
   */
  content: string;

  /**
   * category: Classification for filtering
   * - type: Category (our custom type from above)
   * - WHY?: Ensures only valid categories are used
   */
  category: Category;

  /**
   * createdAt: When the note was created
   * - type: string (ISO date format: '2025-12-30T10:30:00.000Z')
   * - WHY string not Date?: JSON.stringify can't handle Date objects
   *   We'll convert to string for storage, then parse back when needed
   */
  createdAt: string;

  /**
   * updatedAt: When the note was last modified
   * - type: string (ISO date format)
   * - Useful for showing "Last edited" information
   */
  updatedAt: string;
}

/**
 * EXAMPLE of what a Note object looks like:
 *
 * const myNote: Note = {
 *   id: '1735531200000-0.123',
 *   title: 'Grocery List',
 *   content: 'Milk, Eggs, Bread',
 *   category: 'Personal',
 *   createdAt: '2025-12-30T10:30:00.000Z',
 *   updatedAt: '2025-12-30T10:30:00.000Z',
 * };
 *
 * If you forget a property or use the wrong type, TypeScript will show an error!
 */

/**
 * LEARNING: Exporting
 * - 'export' makes these types available to other files
 * - Other files will do: import { Note, Category } from '@/types'
 * - WHY?: Reusability - define once, use everywhere
 */
