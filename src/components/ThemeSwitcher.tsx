import { memo } from 'react';
import { useTheme } from '../context/ThemeContext';

function ThemeSwitcherComponent() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`${theme === 'light' ? 'text-black' : 'text-white'} rounded-md border border-gray-400 dark:border-gray-600 px-4 py-2
                 bg-transparent text-inherit hover:bg-gray-100 dark:hover:bg-gray-800
                 transition-colors text-sm font-medium`}
    >
      {theme === 'light' ? '🌙 Dark Theme' : '☀️ Light Theme'}
    </button>
  );
}

export default memo(ThemeSwitcherComponent);
