/**
 * APP NAVIGATOR - Navigation configuration for the entire app
 *
 * LEARNING: What is navigation?
 * - Navigation controls how users move between screens
 * - Think of it like a browser: forward, back, history
 * - In mobile apps, we use "stack" navigation (screens stack on top)
 *
 * WHY React Navigation?
 * - Industry standard library
 * - Handles iOS and Android differences automatically
 * - Provides native-feeling transitions
 * - Type-safe with TypeScript
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import AddNoteScreen from '../screens/AddNoteScreen';
import { RootStackParamList } from '../types/navigation';
import { colors } from '../constants/colors';

/**
 * LEARNING: Import breakdown
 * - NavigationContainer: Wraps entire navigation tree (only one needed)
 * - createNativeStackNavigator: Creates a stack of screens
 * - Screen components: The actual screens to navigate between
 * - RootStackParamList: TypeScript types for type-safety
 */

/**
 * LEARNING: Creating the Stack Navigator
 *
 * This creates a navigator object with Screen components
 * Think of it as creating a "navigation system" for your app
 *
 * <RootStackParamList> is TypeScript generic for type safety
 */
const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * LEARNING: What is a Stack?
 *
 * Visual representation:
 *
 * User opens app:
 * ┌─────────────┐
 * │ Home Screen │ ← Bottom of stack
 * └─────────────┘
 *
 * User taps "Add Note":
 * ┌──────────────┐
 * │ AddNote      │ ← Top of stack (visible)
 * ├──────────────┤
 * │ Home Screen  │ ← Hidden below
 * └──────────────┘
 *
 * User presses "back":
 * ┌─────────────┐
 * │ Home Screen │ ← Back to home (AddNote removed)
 * └─────────────┘
 *
 * WHY stack? Natural for mobile apps (push new screen, pop to go back)
 */

/**
 * AppNavigator Component
 * - Sets up the navigation structure
 * - Defines which screens exist
 * - Configures how they look and behave
 */
const AppNavigator = () => {
  return (
    <NavigationContainer>
      {/**
       * LEARNING: NavigationContainer
       * - Must wrap your entire navigation tree
       * - Manages navigation state
       * - Handles deep linking
       * - Only ONE per app
       *
       * WHY? Provides context to all navigator components below
       */}

      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          /**
           * LEARNING: screenOptions
           * - Default options for ALL screens
           * - Can be overridden per screen
           * - Saves repetition
           */

          // Header styling
          headerStyle: {
            backgroundColor: colors.cardBackground, // White header
          },
          headerTintColor: colors.textPrimary, // Almost black text/icons
          headerTitleStyle: {
            fontWeight: '600', // Semi-bold title
          },
          /**
           * LEARNING: headerTintColor
           * - Colors the back button and title text
           * - On iOS: back arrow and text
           * - On Android: back arrow
           */

          // Animation style (iOS has card, Android has slide from right)
          animation: 'default',

          // Header shadow
          headerShadowVisible: true,
        }}>
        {/**
         * LEARNING: Stack.Navigator props
         * - initialRouteName: Which screen shows first when app opens
         * - screenOptions: Default options for all screens
         *
         * WHY initialRouteName="Home"?
         * - Users should see the notes list first
         * - Most common starting point
         */}

        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'My Notes', // Header title
            /**
             * LEARNING: Screen-specific options
             * - Override default screenOptions
             * - Each screen can have unique settings
             */
          }}
        />
        {/**
         * LEARNING: Stack.Screen
         * - name: Must match RootStackParamList key ('Home')
         * - component: The component to render (HomeScreen)
         * - options: Screen-specific configuration
         *
         * WHY separate name and title?
         * - name: For navigation code (navigation.navigate('Home'))
         * - title: What users see in header ('My Notes')
         */}

        <Stack.Screen
          name="AddNote"
          component={AddNoteScreen}
          options={{
            title: 'Add Note', // Will update to "Edit Note" dynamically later
            /**
             * LEARNING: Dynamic options
             * In Phase 3, we'll change this to a function:
             * options={({ route }) => ({
             *   title: route.params?.noteId ? 'Edit Note' : 'Add Note',
             * })}
             *
             * This shows different titles for add vs edit
             */

            // Present as modal on iOS (slides up from bottom)
            presentation: 'card', // 'card' = slide from right, 'modal' = slide from bottom
            /**
             * LEARNING: presentation modes
             * - 'card': Standard push (slides from right)
             * - 'modal': Slides from bottom (feels temporary)
             * - 'transparentModal': See previous screen behind
             *
             * We use 'card' for consistency, but 'modal' feels more natural for forms
             */
          }}
        />
      </Stack.Navigator>
      {/**
       * LEARNING: Order of Stack.Screen matters!
       * - First screen in code = deeper in visual stack
       * - Home is listed first (bottom of stack)
       * - AddNote is second (can be pushed on top)
       *
       * But initialRouteName determines what shows first!
       */}
    </NavigationContainer>
  );
};

/**
 * LEARNING: Navigation Flow
 *
 * 1. App starts
 *    → NavigationContainer initializes
 *    → Stack.Navigator looks at initialRouteName
 *    → Renders Home screen
 *
 * 2. User taps "Add Note" button in HomeScreen
 *    → HomeScreen calls: navigation.navigate('AddNote', {})
 *    → Stack.Navigator pushes AddNote screen on top
 *    → Animated transition (slide from right)
 *
 * 3. User presses back button
 *    → AddNote screen calls: navigation.goBack()
 *    → OR user taps native back button (automatic)
 *    → Stack.Navigator pops AddNote screen
 *    → Home screen is revealed (slide from left)
 *
 * 4. User navigates to edit
 *    → HomeScreen calls: navigation.navigate('AddNote', { noteId: '123' })
 *    → AddNote screen receives noteId in route.params
 *    → Loads that note's data for editing
 */

/**
 * LEARNING: Common navigation methods
 *
 * Available in navigation prop:
 *
 * navigation.navigate('ScreenName')
 *   - Go to a screen (won't duplicate if already there)
 *
 * navigation.push('ScreenName')
 *   - Always add new screen (can have duplicates)
 *
 * navigation.goBack()
 *   - Go back one screen (pop from stack)
 *
 * navigation.popToTop()
 *   - Go back to first screen (clear entire stack)
 *
 * navigation.replace('ScreenName')
 *   - Replace current screen (can't go back)
 *
 * WHY different methods?
 * - navigate: Most common, prevents duplicates
 * - push: For screens you might visit multiple times
 * - goBack: User-initiated back action
 * - replace: Login → Home (can't go back to login)
 */

export default AppNavigator;

/**
 * HOW TO USE THIS IN APP:
 *
 * In App.tsx:
 *   import AppNavigator from './src/navigation/AppNavigator';
 *
 *   function App() {
 *     return (
 *       <SafeAreaProvider>
 *         <AppNavigator />
 *       </SafeAreaProvider>
 *     );
 *   }
 *
 * The navigation automatically:
 * - Shows Home screen first
 * - Adds back buttons to other screens
 * - Handles gestures (swipe from left to go back on iOS)
 * - Manages the screen stack
 */

/**
 * PHASE 2 KEY CONCEPTS:
 *
 * 1. Stack Navigation - Screens stack on top of each other
 * 2. NavigationContainer - Wraps everything, manages state
 * 3. Navigator - Defines which screens exist
 * 4. Screen - Individual screen configuration
 * 5. Props: navigation and route - Available in screen components
 * 6. Type safety - TypeScript prevents navigation errors
 *
 * NEXT: We'll create AddNoteScreen and update HomeScreen to use navigation!
 */
