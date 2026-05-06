import { Switch, Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import ScreenContainer from "../../components/layout/ScreenContainer";
import { useAuth } from "../../hooks/useAuth";
import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../hooks/useLanguage";
import livreurTranslations from "../../i18n/livreur.translations";
import styles from "../../styles/profil.styles";

function getInitial(user) {
  const name = user?.prenom || user?.nom || user?.email || "L";
  return String(name).charAt(0).toUpperCase();
}

function ProfilScreen() {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { language, changerLangue } = useLanguage();

  const t = livreurTranslations[language] || livreurTranslations.fr;

  const languageOptions = [
    { key: "fr", label: "FR", text: t.french },
    { key: "en", label: "EN", text: t.english },
    { key: "mg", label: "MG", text: t.malagasy },
  ];

  return (
    <ScreenContainer>
      <View style={[styles.heroCard, isDark ? styles.heroCardDark : null]}>
        <Text style={styles.heroTitle}>{t.profilTitle}</Text>
        <Text style={styles.heroText}>{t.profilSubtitle}</Text>
      </View>

      <View style={[styles.card, isDark ? styles.cardDark : null]}>
        <Text style={[styles.cardTitle, isDark ? styles.cardTitleDark : null]}>
          {t.accountInfo}
        </Text>

        <View style={styles.profileRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{getInitial(user)}</Text>
          </View>

          <View>
            <Text style={[styles.name, isDark ? styles.nameDark : null]}>
              {user?.nom || "Livreur"} {user?.prenom || ""}
            </Text>

            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {t.email} : {user?.email || t.notProvided}
            </Text>

            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {t.role} : {user?.role || "livreur"}
            </Text>
          </View>
        </View>
      </View>

      <View style={[styles.card, isDark ? styles.cardDark : null]}>
        <Text style={[styles.cardTitle, isDark ? styles.cardTitleDark : null]}>
          {t.settings}
        </Text>

        <View style={[styles.settingRow, isDark ? styles.settingRowDark : null]}>
          <View style={styles.settingHeader}>
            <View style={{ flex: 1, paddingRight: 12 }}>
              <Text
                style={[
                  styles.settingTitle,
                  isDark ? styles.settingTitleDark : null,
                ]}
              >
                {t.darkMode}
              </Text>

              <Text
                style={[
                  styles.settingDescription,
                  isDark ? styles.settingDescriptionDark : null,
                ]}
              >
                {t.darkModeDescription}
              </Text>
            </View>

            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: "#CBD5E1", true: "#93C5FD" }}
              thumbColor={isDark ? "#3B82F6" : "#F8FAFC"}
            />
          </View>
        </View>

        <View style={[styles.settingRow, isDark ? styles.settingRowDark : null]}>
          <Text
            style={[
              styles.settingTitle,
              isDark ? styles.settingTitleDark : null,
            ]}
          >
            {t.language}
          </Text>

          <Text
            style={[
              styles.settingDescription,
              isDark ? styles.settingDescriptionDark : null,
            ]}
          >
            {t.languageDescription}
          </Text>

          <View style={styles.languageGrid}>
            {languageOptions.map((item) => {
              const active = language === item.key;

              return (
                <TouchableOpacity
                  key={item.key}
                  style={[
                    styles.languageButton,
                    isDark ? styles.languageButtonDark : null,
                    active ? styles.languageButtonActive : null,
                  ]}
                  onPress={() => changerLangue(item.key)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.languageText,
                      active ? styles.languageTextActive : null,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <MaterialCommunityIcons name="logout" size={20} color="#FFFFFF" />
        <Text style={styles.logoutText}>{t.logout}</Text>
      </TouchableOpacity>
    </ScreenContainer>
  );
}

export default ProfilScreen;