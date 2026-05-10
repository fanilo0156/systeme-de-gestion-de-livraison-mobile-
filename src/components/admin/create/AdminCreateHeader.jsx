import { Text, View } from "react-native";

import styles from "../../../styles/adminCreateLivraison.styles";

function AdminCreateHeader({ t, isDark }) {
  return (
    <View style={styles.header}>
      <View style={{ flex: 1, paddingRight: 170 }}>
        <Text style={[styles.hello, isDark ? styles.helloDark : null]}>
          {t.hello}
        </Text>

        <Text style={[styles.title, isDark ? styles.titleDark : null]}>
          {t.title}
        </Text>

        <Text style={[styles.subtitle, isDark ? styles.subtitleDark : null]}>
          {t.subtitle}
        </Text>
      </View>
    </View>
  );
}

export default AdminCreateHeader;