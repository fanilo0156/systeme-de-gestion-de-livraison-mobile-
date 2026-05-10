import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";

import styles from "../../../styles/adminLivraisonDetail.styles";

export function AdminDetailLoading({ t, isDark }) {
  return (
    <View style={[styles.loadingBox, isDark ? styles.loadingBoxDark : null]}>
      <ActivityIndicator size="large" color="#2563EB" />

      <Text style={[styles.loadingText, isDark ? styles.loadingTextDark : null]}>
        {t.loading}
      </Text>
    </View>
  );
}

export function AdminDetailError({ t, erreur, onRetry }) {
  return (
    <View style={styles.errorBox}>
      <Text style={styles.errorTitle}>{t.errorTitle}</Text>

      <Text style={styles.errorText}>{erreur}</Text>

      <TouchableOpacity
        activeOpacity={0.84}
        onPress={onRetry}
        style={styles.retryButton}
      >
        <Text style={styles.retryText}>{t.retry}</Text>
      </TouchableOpacity>
    </View>
  );
}