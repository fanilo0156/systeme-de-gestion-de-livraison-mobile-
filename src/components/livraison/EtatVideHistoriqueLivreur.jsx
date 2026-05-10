import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/historiqueLivreur.styles";

function EtatVideHistoriqueLivreur({ isDark, t }) {
  return (
    <View style={[styles.emptyBox, isDark ? styles.emptyBoxDark : null]}>
      <MaterialCommunityIcons
        name="history"
        size={44}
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

export default EtatVideHistoriqueLivreur;