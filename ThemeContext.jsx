import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const ThemeContext = createContext(null);

const THEME_KEY = "app_theme";

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [loadingTheme, setLoadingTheme] = useState(true);

  const chargerTheme = useCallback(async () => {
    try {
      const savedTheme = await AsyncStorage.getItem(THEME_KEY);

      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
      }
    } catch (error) {
      console.log("THEME LOAD ERROR:", error);
    } finally {
      setLoadingTheme(false);
    }
  }, []);

  useEffect(() => {
    chargerTheme();
  }, [chargerTheme]);

  const changerTheme = useCallback(async (newTheme) => {
    const themeValue = newTheme === "dark" ? "dark" : "light";

    setTheme(themeValue);
    await AsyncStorage.setItem(THEME_KEY, themeValue);
  }, []);

  const toggleTheme = useCallback(async () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    await changerTheme(nextTheme);
  }, [theme, changerTheme]);

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === "dark",
      loadingTheme,
      changerTheme,
      toggleTheme,
    }),
    [theme, loadingTheme, changerTheme, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}