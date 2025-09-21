// Brand Color Palette - Minimal & Modern
const Colors = {
  // === Primary Brand Colors ===
  primary: '#007AFF',            // iOS blue – clean, professional
  primaryLight: '#4DA6FF',       // Hover/pressed state
  primaryDark: '#0056CC',        // Darker shade for contrast

  // === Secondary / Accent Colors ===
  secondary: '#5856D6',          // Purple accent (links, highlights)
  accent: '#FF9500',             // Orange for CTAs/warnings

  // === Background Colors ===
  backgroundLight: '#FFFFFF',    // Default light mode background
  backgroundDark: '#1C1C1E',     // Default dark mode background
  backgroundSecondaryLight: '#F8F9FA',
  backgroundSecondaryDark: '#2C2C2E',

  // === Text Colors ===
  textLightPrimary: '#1D1D1F',   // Main text (light mode)
  textLightSecondary: '#8E8E93', // Secondary (light mode)
  textDarkPrimary: '#FFFFFF',    // Main text (dark mode)
  textDarkSecondary: '#EBEBF5',  // Secondary (dark mode)

  // === Borders & Dividers ===
  borderLight: '#E5E5EA',
  borderDark: '#38383A',
  dividerLight: '#F2F2F7',
  dividerDark: '#2C2C2E',

  // === Status Colors ===
  success: '#34C759',   // Online / Success
  warning: '#FF9500',   // Warning
  error: '#FF3B30',     // Errors
  info: '#007AFF',      // Info

  // === Surfaces (Cards, Modals, Nav) ===
  surfaceLight: '#FFFFFF',
  surfaceDark: '#2C2C2E',
  surfaceElevatedLight: '#FFFFFF',
  surfaceElevatedDark: '#3A3A3C',

  // === Chat Specific ===
  messageUserLight: '#007AFF',       // User’s bubble (light)
  messageOtherLight: '#F2F2F7',      // Other’s bubble (light)
  messageUserDark: '#007AFF',        // User’s bubble (dark)
  messageOtherDark: '#2C2C2E',       // Other’s bubble (dark)

  // === Interactive States ===
  interactive: '#007AFF',
  interactivePressed: '#0056CC',
  interactiveDisabled: '#C7C7CC',

  // === Gradient (optional) ===
  gradientStart: '#007AFF',
  gradientEnd: '#5856D6',
};

// === Utility: Theme Mapper ===
const getThemeColors = (isDarkMode = false) => ({
  background: isDarkMode ? Colors.backgroundDark : Colors.backgroundLight,
  backgroundSecondary: isDarkMode ? Colors.backgroundSecondaryDark : Colors.backgroundSecondaryLight,
  textPrimary: isDarkMode ? Colors.textDarkPrimary : Colors.textLightPrimary,
  textSecondary: isDarkMode ? Colors.textDarkSecondary : Colors.textLightSecondary,
  surface: isDarkMode ? Colors.surfaceDark : Colors.surfaceLight,
  border: isDarkMode ? Colors.borderDark : Colors.borderLight,
  divider: isDarkMode ? Colors.dividerDark : Colors.dividerLight,
  messageUser: isDarkMode ? Colors.messageUserDark : Colors.messageUserLight,
  messageOther: isDarkMode ? Colors.messageOtherDark : Colors.messageOtherLight,
});

// ✅ Exports at the bottom
export { Colors, getThemeColors };
export default Colors;
