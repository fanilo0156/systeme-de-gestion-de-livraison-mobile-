import { Text, View } from "react-native";

import styles from "../../../styles/adminHistorique.styles";

function AdminHistoriqueHeader({ t, isDark }) {
  return (
    <View style={styles.header}>
      <Text style={styles.eyebrow}>{t.eyebrow}</Text>

      <Text style={[styles.title, isDark ? styles.titleDark : null]}>
        {t.title}
      </Text>

      <Text style={[styles.subtitle, isDark ? styles.subtitleDark : null]}>
        {t.subtitle}
      </Text>
    </View>
  );
}

export default AdminHistoriqueHeader;