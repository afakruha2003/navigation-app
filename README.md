# Navigation App

A React Native application demonstrating advanced navigation patterns using Expo Router, including tab navigation, stack navigation, and modals.

## Description

This Expo-based React Native app showcases various navigation techniques with Expo Router. It features a tab-based navigation system with multiple screens, modal presentations, and theme support (light/dark mode).

## Features

- Tab-based navigation with multiple screens (Home, Recipe, Cookies)
- Stack navigation with modal support
- Theme provider with dark/light mode support
- Haptic feedback integration
- TypeScript support
- Cross-platform support (iOS, Android, Web)

## Installation

1. Ensure you have Node.js and npm installed.
2. Install Expo CLI globally:
   ```
   npm install -g @expo/cli
   ```
3. Clone or download this repository.
4. Navigate to the project directory:
   ```
   cd navigation-app
   ```
5. Install dependencies:
   ```
   npm install
   ```

## Usage

1. Start the Expo development server:
   ```
   npm start
   ```
2. Use the Expo Go app on your mobile device to scan the QR code, or run on an emulator/simulator.
3. For web:
   ```
   npm run web
   ```
4. For Android:
   ```
   npm run android
   ```
5. For iOS:
   ```
   npm run ios
   ```

## Technologies Used

- React Native
- Expo
- Expo Router (for navigation)
- React Navigation (bottom tabs, drawer, elements)
- TypeScript
- React Native Reanimated
- React Native Gesture Handler
- Expo Vector Icons
- Expo Haptics

## Project Structure

- `app/`: Expo Router pages and layouts
  - `_layout.tsx`: Root layout with theme provider
  - `(tabs)/`: Tab navigation group
    - `_layout.tsx`: Tab layout
    - `index.tsx`: Home tab
    - `recipe.tsx`: Recipe tab
    - `cookies.tsx`: Cookies tab
  - `modal.tsx`: Modal screen
- `components/`: Reusable components
- `constants/`: App constants
- `hooks/`: Custom hooks (color scheme)
- `assets/images/`: Images
- `scripts/`: Utility scripts

## Scripts

- `npm start`: Start the development server
- `npm run reset-project`: Reset to a blank project
- `npm run lint`: Run ESLint

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting: `npm run lint`
5. Test thoroughly
6. Submit a pull request

## License

This project is licensed under the MIT License.
