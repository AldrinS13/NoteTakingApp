/**
 * HELPER FUNCTIONS - Reusable utility functions
 *
 * WHY create helper functions?
 * - DRY principle: Don't Repeat Yourself
 * - Easier to test
 * - One place to fix bugs
 * - Makes code more readable
 */

import { Note } from '../types';

/**
 * LEARNING: Function declaration types
 *
 * Modern JavaScript uses arrow functions:
 * const functionName = (parameters) => { return value; }
 *
 * WHY arrow functions?
 * - Shorter syntax
 * - Don't create their own 'this' context (important in React)
 * - More consistent than 'function' keyword
 */

/**
 * Generates a unique ID for a new note
 *
 * LEARNING: How this works
 * 1. Date.now() - Gets current time in milliseconds since 1970
 *    Example: 1735531200000
 * 2. Math.random() - Generates random number between 0 and 1
 *    Example: 0.123456789
 * 3. Template literal - Combines them with a dash
 *    Example: '1735531200000-0.123456789'
 *
 * WHY this approach?
 * - Timestamp ensures chronological ordering
 * - Random part prevents collisions if created at same millisecond
 * - Simple, no library needed (later we might use uuid library)
 */
export const generateId = (): string => {
  // Template literals use backticks `` and ${} for variables
  return `${Date.now()}-${Math.random()}`;
};

/**
 * LEARNING: Type annotation
 * (): string means this function returns a string
 * TypeScript will error if we try to return a number!
 */

/**
 * Formats a date string to a readable format
 *
 * LEARNING: Date handling
 * - Input: '2025-12-30T10:30:00.000Z' (ISO format)
 * - Output: 'Dec 30, 2025'
 *
 * @param dateString - ISO date string
 * @returns Formatted date string
 */
export const formatDate = (dateString: string): string => {
  // Create a Date object from the string
  const date = new Date(dateString);

  // LEARNING: toLocaleDateString() formats date based on user's locale
  // Options object specifies what parts to include
  return date.toLocaleDateString('en-US', {
    month: 'short', // 'Dec' instead of 'December'
    day: 'numeric', // '30' instead of '30th'
    year: 'numeric', // '2025'
  });
};

/**
 * LEARNING: Function parameters
 * (dateString: string) means:
 * - Parameter name: dateString
 * - Type: string
 * - TypeScript ensures you pass a string when calling this function
 */

/**
 * Truncates text to a maximum length with ellipsis
 *
 * EXAMPLE:
 * truncateText('This is a very long text', 10)
 * Returns: 'This is a...'
 *
 * @param text - The text to truncate
 * @param maxLength - Maximum length before truncating
 * @returns Truncated text with ... if too long
 */
export const truncateText = (text: string, maxLength: number): string => {
  // LEARNING: Ternary operator (shorthand if-else)
  // condition ? valueIfTrue : valueIfFalse
  //
  // This reads as: "If text length > maxLength, truncate it, otherwise return as-is"
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
};

/**
 * LEARNING: String methods
 * - text.length - Property that tells you how many characters
 * - text.substring(start, end) - Extracts part of string
 *   Example: 'Hello'.substring(0, 3) returns 'Hel'
 */

/**
 * SAMPLE DATA - For testing before we add real CRUD
 *
 * LEARNING: Array of objects
 * - Square brackets [] create an array
 * - Each item is a Note object matching our interface
 * - Commas separate items
 * - WHY?: We can display these before implementing database
 */
export const SAMPLE_NOTES: Note[] = [
  {
    id: '1',
    title: 'Welcome to Notes App!',
    content:
      'This is your first note. You can create, edit, and delete notes. Try tapping this card to see the full content!',
    category: 'Personal',
    createdAt: new Date('2025-12-30T10:00:00').toISOString(),
    updatedAt: new Date('2025-12-30T10:00:00').toISOString(),
  },
  {
    id: '2',
    title: 'Meeting Notes',
    content:
      'Discuss project timeline, assign tasks to team members, review budget constraints.',
    category: 'Work',
    createdAt: new Date('2025-12-30T11:30:00').toISOString(),
    updatedAt: new Date('2025-12-30T11:30:00').toISOString(),
  },
  {
    id: '3',
    title: 'App Ideas',
    content:
      'Build a weather app, create a todo list with priorities, develop a recipe organizer.',
    category: 'Ideas',
    createdAt: new Date('2025-12-30T14:00:00').toISOString(),
    updatedAt: new Date('2025-12-30T14:00:00').toISOString(),
  },
];

/**
 * LEARNING: Type annotation on arrays
 * Note[] means "an array of Note objects"
 * TypeScript ensures each object has all required Note properties
 */

/**
 * LEARNING: new Date() and toISOString()
 * - new Date('2025-12-30T10:00:00') creates a Date object
 * - toISOString() converts it to standard string format
 * - WHY?: Consistent format for storage and comparison
 */

/**
 * HOW TO USE THESE HELPERS:
 *
 * import { generateId, formatDate, truncateText, SAMPLE_NOTES } from '../utils/helpers';
 *
 * const newId = generateId();
 * // Result: '1735531200000-0.123456789'
 *
 * const formattedDate = formatDate('2025-12-30T10:30:00.000Z');
 * // Result: 'Dec 30, 2025'
 *
 * const shortText = truncateText('Long text here', 10);
 * // Result: 'Long text ...'
 *
 * const notes = SAMPLE_NOTES;
 * // Result: Array of 3 sample notes
 */
