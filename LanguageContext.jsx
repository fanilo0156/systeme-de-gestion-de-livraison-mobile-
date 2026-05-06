import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const LanguageContext = createContext(null);

const LANGUAGE_KEY = "app_language";

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("fr");
  const [loadingLanguage, setLoadingLanguage] = useState(true);

  const chargerLangue = useCallback(async () => {
    try {
      const savedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);

      if (savedLanguage === "fr" || savedLanguage === "en" || savedLanguage === "mg") {
        setLanguage(savedLanguage);
      }
    } catch (error) {
      console.log("LANGUAGE LOAD ERROR:", error);
    } finally {
      setLoadingLanguage(false);
    }
  }, []);

  useEffect(() => {
    chargerLangue();
  }, [chargerLangue]);

  const changerLangue = useCallback(async (newLanguage) => {
    const allowedLanguages = ["fr", "en", "mg"];
    const languageValue = allowedLanguages.includes(newLanguage)
      ? newLanguage
      : "fr";

    setLanguage(languageValue);
    await AsyncStorage.setItem(LANGUAGE_KEY, languageValue);
  }, []);

  const value = useMemo(
    () => ({
      language,
      loadingLanguage,
      changerLangue,
    }),
    [language, loadingLanguage, changerLangue]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}