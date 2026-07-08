import logo1 from '../assets/Logo1.png';
import logo2 from '../assets/Logo2.png';
import { useTheme } from '../context/ThemeContext';
import ThemeSwitcher from './ThemeSwitcher';

export default function Header() {
  const { theme } = useTheme();

  return (
    <header className="w-full flex items-center justify-between px-6 py-4 shadow-md bg-white dark:bg-gray-900">
      <img
        src={theme === 'dark' ? logo1 : logo2}
        alt="Gila Software logo"
        className="h-10 w-auto"
      />
      <ThemeSwitcher />
    </header>
  );
}
