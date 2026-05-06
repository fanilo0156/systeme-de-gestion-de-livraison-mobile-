import { SafeAreaView, Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useTheme } from "../../hooks/useTheme";
import styles from "../../styles/appHeader.styles";

function AppHeader({
  title,
  subtitle,
  navigation,
  showBack = false,
  showRefresh = true,
  onRefresh,
  notificationCount = 0,
}) {
  const { isDark } = useTheme();

  function handleBack() {
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
    }
  }

  const iconColor = isDark ? "#60A5FA" : "#2563EB";
  const textColor = isDark ? "#F8FAFC" : "#0F172A";

  return (
    <SafeAreaView style={[styles.safeArea, isDark ? styles.safeAreaDark : null]}>
      <View style={[styles.header, isDark ? styles.headerDark : null]}>
        {showBack ? (
          <View style={styles.leftZone}>
            <TouchableOpacity
              style={[styles.backButton, isDark ? styles.backButtonDark : null]}
              onPress={handleBack}
              activeOpacity={0.75}
            >
              <MaterialCommunityIcons
                name="arrow-left"
                size={29}
                color={textColor}
              />
            </TouchableOpacity>
          </View>
        ) : null}

        <View style={styles.titleZone}>
          {subtitle ? (
            <Text style={[styles.subtitle, isDark ? styles.subtitleDark : null]}>
              {subtitle}
            </Text>
          ) : null}

          <Text style={[styles.title, isDark ? styles.titleDark : null]}>
            {title}
          </Text>
        </View>

        <View style={styles.rightZone}>
          {showRefresh ? (
            <TouchableOpacity
              style={[styles.iconButton, isDark ? styles.iconButtonDark : null]}
              onPress={onRefresh}
              activeOpacity={0.75}
            >
              <MaterialCommunityIcons
                name="refresh"
                size={28}
                color={iconColor}
              />
            </TouchableOpacity>
          ) : null}

          <TouchableOpacity
            style={[
              styles.notificationButton,
              isDark ? styles.notificationButtonDark : null,
            ]}
            activeOpacity={0.75}
          >
            <MaterialCommunityIcons
              name="bell-outline"
              size={27}
              color={iconColor}
            />

            {notificationCount > 0 ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {notificationCount > 9 ? "9+" : notificationCount}
                </Text>
              </View>
            ) : null}
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default AppHeader;