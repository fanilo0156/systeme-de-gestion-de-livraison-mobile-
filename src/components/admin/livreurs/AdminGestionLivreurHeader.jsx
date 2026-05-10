import { Text, View } from "react-native";

import styles from "../../../styles/adminGestionLivreur.styles";

function AdminGestionLivreurHeader({ t, isDark }) {
  return (
    <View style={styles.header}>
      <Text style={styles.eyebrow}>{t.driversManagement}</Text>

      <Text style={[styles.title, isDark ? styles.titleDark : null]}>
        {t.pageTitle}
      </Text>

      <Text style={[styles.subtitle, isDark ? styles.subtitleDark : null]}>
        {t.pageSubtitle}
      </Text>
    </View>
  );
}

export default AdminGestionLivreurHeader;