import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../../styles/adminHistorique.styles";

export function AdminHistoriqueLoading({ t, isDark }) {
  return (
    <View style={[styles.loadingBox, isDark ? styles.loadingBoxDark : null]}>
      <ActivityIndicator size="large" color="#2563EB" />

      <Text style={[styles.loadingText, isDark ? styles.loadingTextDark : null]}>
        {t.loading}
      </Text>
    </View>
  );
}

export function AdminHistoriqueError({ erreur, onRetry, t }) {
  return (
    <View style={styles.errorBox}>
      <Text style={styles.errorTitle}>{t.loadError}</Text>

      <Text style={styles.errorText}>{erreur}</Text>

      <TouchableOpacity
        activeOpacity={0.84}
        style={styles.retryButton}
        onPress={onRetry}
      >
        <Text style={styles.retryText}>{t.retry}</Text>
      </TouchableOpacity>
    </View>
  );
}

export function AdminHistoriqueEmpty({ t, isDark }) {
  return (
    <View style={[styles.emptyCard, isDark ? styles.emptyCardDark : null]}>
      <MaterialCommunityIcons
        name="archive-search-outline"
        size={48}
        color="#94A3B8"
      />

      <Text style={[styles.emptyTitle, isDark ? styles.emptyTitleDark : null]}>
        {t.emptyTitle}
      </Text>

      <Text style={[styles.emptyText, isDark ? styles.emptyTextDark : null]}>
        {t.emptyText}
      </Text>
    </View>
  );
}