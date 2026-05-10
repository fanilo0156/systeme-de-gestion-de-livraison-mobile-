import { ScrollView, Switch, Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useAuth } from "../../hooks/useAuth";
import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../hooks/useLanguage";

import adminProfileTranslations from "../../i18n/adminProfile.translations";

import styles from "../../styles/adminProfile.styles";

function getInitial(user) {
  const name = user?.prenom || user?.nom || user?.email || "A";
  return String(name).charAt(0).toUpperCase();
}

function getFullName(user, t) {
  const fullName = `${user?.nom || ""} ${user?.prenom || ""}`.trim();

  return fullName || user?.email || t.defaultAdminName;
}

function AdminProfileScreen({ navigation }) {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { language, changerLangue } = useLanguage();

  const t = adminProfileTranslations[language] || adminProfileTranslations.fr;

  const languageOptions = [
    {
      key: "fr",
      label: "FR",
      text: t.french,
    },
    {
      key: "en",
      label: "EN",
      text: t.english,
    },
    {
      key: "mg",
      label: "MG",
      text: t.malagasy,
    },
  ];

  function retournerDashboard() {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
      return;
    }

    navigation.navigate("AdminTabs", {
      screen: "AdminDashboard",
    });
  }

  return (
    <View style={[styles.page, isDark ? styles.pageDark : null]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.topBar}>
          <TouchableOpacity
            activeOpacity={0.82}
            style={[styles.backButton, isDark ? styles.backButtonDark : null]}
            onPress={retournerDashboard}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={22}
              color="#2563EB"
            />

            <Text style={styles.backText}>{t.back}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.header}>
          <Text style={[styles.eyebrow, isDark ? styles.eyebrowDark : null]}>
            {t.accountAdmin}
          </Text>

          <Text style={[styles.title, isDark ? styles.titleDark : null]}>
            {t.profile}
          </Text>
        </View>

        <View style={[styles.heroCard, isDark ? styles.heroCardDark : null]}>
          <View>
            <Text style={styles.heroTitle}>{t.profile}</Text>
            <Text style={styles.heroText}>{t.accountAdmin}</Text>
          </View>

          <MaterialCommunityIcons
            name="shield-account-outline"
            size={86}
            color="#FFFFFF"
            style={styles.heroIcon}
          />
        </View>

        <View style={[styles.card, isDark ? styles.cardDark : null]}>
          <Text style={[styles.cardTitle, isDark ? styles.cardTitleDark : null]}>
            {t.accountInfo}
          </Text>

          <View style={styles.profileRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{getInitial(user)}</Text>
            </View>

            <View style={styles.profileInfo}>
              <Text
                style={[styles.name, isDark ? styles.nameDark : null]}
                numberOfLines={1}
              >
                {getFullName(user, t)}
              </Text>

              <View style={styles.infoLine}>
                <MaterialCommunityIcons
                  name="email-outline"
                  size={17}
                  color={isDark ? "#CBD5E1" : "#64748B"}
                />

                <Text
                  style={[styles.infoText, isDark ? styles.infoTextDark : null]}
                  numberOfLines={1}
                >
                  {t.email} : {user?.email || t.notProvided}
                </Text>
              </View>

              <View style={styles.infoLine}>
                <MaterialCommunityIcons
                  name="account-tie-outline"
                  size={17}
                  color={isDark ? "#CBD5E1" : "#64748B"}
                />

                <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
                  {t.role} : {user?.role || "admin"}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={[styles.card, isDark ? styles.cardDark : null]}>
          <Text style={[styles.cardTitle, isDark ? styles.cardTitleDark : null]}>
            {t.settings}
          </Text>

          <View style={[styles.settingRow, isDark ? styles.settingRowDark : null]}>
            <View style={styles.settingTextBox}>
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
              trackColor={{
                false: "#CBD5E1",
                true: "#93C5FD",
              }}
              thumbColor={isDark ? "#3B82F6" : "#FFFFFF"}
            />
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
                    activeOpacity={0.82}
                    style={[
                      styles.languageButton,
                      isDark ? styles.languageButtonDark : null,
                      active ? styles.languageButtonActive : null,
                    ]}
                    onPress={() => changerLangue(item.key)}
                  >
                    <Text
                      style={[
                        styles.languageLabel,
                        isDark ? styles.languageLabelDark : null,
                        active ? styles.languageLabelActive : null,
                      ]}
                    >
                      {item.label}
                    </Text>

                    <Text
                      style={[
                        styles.languageText,
                        isDark ? styles.languageTextDark : null,
                        active ? styles.languageTextActive : null,
                      ]}
                    >
                      {item.text}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>

        <TouchableOpacity
          activeOpacity={0.86}
          style={styles.logoutButton}
          onPress={logout}
        >
          <MaterialCommunityIcons name="logout" size={22} color="#FFFFFF" />

          <Text style={styles.logoutText}>{t.logout}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

export default AdminProfileScreen;