import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/mesLivraisons.styles";

function EtatVideMesLivraisons({ isDark, t }) {
  return (
    <View style={[styles.emptyBox, isDark ? styles.emptyBoxDark : null]}>
      <MaterialCommunityIcons
        name="clipboard-text-off-outline"
        size={44}
        color="#94A3B8"
      />

      <Text style={[styles.emptyTitle, isDark ? styles.emptyTitleDark : null]}>
        {t.noDeliveryTitle}
      </Text>

      <Text style={[styles.emptyText, isDark ? styles.emptyTextDark : null]}>
        {t.noDeliveryText}
      </Text>
    </View>
  );
}

export default EtatVideMesLivraisons;