/**
 * NAVIGATION TYPES - Type safety for navigation
 *
 * LEARNING: Type-safe navigation
 * - TypeScript helps catch navigation errors before runtime
 * - Autocomplete for screen names and params
 * - Prevents passing wrong data between screens
 *
 * WHY this file?
 * - Centralized navigation type definitions
 * - All screens know what params they can receive
 * - Editor autocomplete when navigating: navigation.navigate('...')
 *
 * PHASE 5 NOTE:
 * - Now fully type-safe, no 'as any' workarounds needed!
 * - Only pass data (noteId), not functions
 * - Functions come from Context API via useNotes()
 * - Clean, professional navigation types
 */

import { Note } from './index';

/**
 * LEARNING: RootStackParamList
 *
 * This defines ALL screens in our app and their parameters
 * Think of it as a map: ScreenName → Parameters
 *
 * Format:
 * {
 *   ScreenName: undefined,        // No parameters
 *   ScreenName: { param: type },  // With parameters
 * }
 */
export type RootStackParamList = {
  /**
   * Home Screen - The main notes list
   * - undefined means it doesn't receive any navigation params
   * - You navigate with: navigation.navigate('Home')
   */
  Home: undefined;

  /**
   * AddNote Screen - Create or edit a note
   * - Can receive optional parameters
   * - If noteId exists, we're EDITING
   * - If noteId is undefined, we're CREATING
   *
   * LEARNING: Optional properties with '?'
   * - noteId?: string means it's optional (can be undefined)
   * - Without '?', TypeScript would require it always
   *
   * PHASE 5 CLEAN PARAMS:
   * - Only pass noteId (data)
   * - Don't pass functions (onSave, onUpdate, existingNote)
   * - Functions come from useNotes() hook
   * - existingNote found in context's notes array
   * - Type-safe, no 'as any' needed!
   *
   * Navigation examples:
   * - Creating: navigation.navigate('AddNote');
   * - Editing: navigation.navigate('AddNote', { noteId: '123' });
   */
  AddNote: {
    noteId?: string; // If provided, we're editing that note
  };
};

/**
 * LEARNING: How this works in practice
 *
 * Navigate to Home (no params):
 *   navigation.navigate('Home');
 *
 * Navigate to AddNote for new note (no params):
 *   navigation.navigate('AddNote', {});
 *
 * Navigate to AddNote for editing (with noteId):
 *   navigation.navigate('AddNote', { noteId: '123' });
 *
 * TypeScript will error if you:
 * - Use wrong screen name: navigation.navigate('HomePage') ❌
 * - Pass wrong params: navigation.navigate('Home', { id: '1' }) ❌
 * - Forget required params (none in our case, all optional)
 */

/**
 * LEARNING: Why use a type instead of hardcoded strings?
 *
 * Without types:
 *   navigation.navigate('AddNte', { notId: '123' }); // Typo! Runtime error!
 *
 * With types:
 *   navigation.navigate('AddNte', { notId: '123' }); // TypeScript error immediately!
 *
 * Benefits:
 * 1. Autocomplete when typing screen names
 * 2. Autocomplete when typing params
 * 3. Catch typos before running the app
 * 4. Refactoring is easier (rename a screen, see all errors)
 */

/**
 * LEARNING: Navigation Prop Types
 *
 * Each screen receives navigation and route props
 * These types help TypeScript understand them
 *
 * We'll use these later when we update our screens
 */
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';

/**
 * Navigation prop type for Home screen
 * - Allows: navigation.navigate('AddNote', { noteId: '123' })
 */
export type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

/**
 * Navigation prop type for AddNote screen
 * - Allows: navigation.navigate('Home')
 * - Allows: navigation.goBack()
 */
export type AddNoteScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'AddNote'
>;

/**
 * Route prop type for AddNote screen
 * - Allows accessing params: route.params?.noteId
 */
export type AddNoteScreenRouteProp = RouteProp<RootStackParamList, 'AddNote'>;

/**
 * LEARNING: Generic types
 *
 * NativeStackNavigationProp<RootStackParamList, 'Home'>
 *                          ^^^^^^^^^^^^^^^^^^  ^^^^^^
 *                          All screens         Current screen
 *
 * This says: "Navigation prop for Home screen, with these screens available"
 *
 * WHY generics? Reusability!
 * - Same NativeStackNavigationProp works for all screens
 * - Just pass different screen names
 * - TypeScript figures out what's valid for each screen
 */

/**
 * EXAMPLE: Using these types in a component
 *
 * interface HomeScreenProps {
 *   navigation: HomeScreenNavigationProp;
 * }
 *
 * const HomeScreen = ({ navigation }: HomeScreenProps) => {
 *   // TypeScript knows these are valid:
 *   navigation.navigate('AddNote', {});
 *   navigation.navigate('AddNote', { noteId: '123' });
 *
 *   // TypeScript errors on these:
 *   navigation.navigate('Settings'); // Screen doesn't exist
 *   navigation.navigate('AddNote', { wrongParam: true }); // Wrong param
 * };
 */
