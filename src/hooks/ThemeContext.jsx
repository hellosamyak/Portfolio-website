import { useEffect, useState } from 'react';
import ThemeContext from './themeContext.js';

export function ThemeProvider({ children }) {
  const [night, setNight] = useState(() => window.localStorage.getItem('portfolio-theme') === 'night');
  useEffect(() => {
    document.documentElement.dataset.theme = night ? 'night' : 'day';
    window.localStorage.setItem('portfolio-theme', night ? 'night' : 'day');
  }, [night]);
  const toggleTheme = () => setNight((current) => !current);
  return <ThemeContext.Provider value={{ night, toggleTheme }}>{children}</ThemeContext.Provider>;
}
