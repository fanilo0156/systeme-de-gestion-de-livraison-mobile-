import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/livraisonDetail.styles";

function LigneInfo({ label, value, isDark }) {
  return (
    <View style={[styles.infoRow, isDark ? styles.infoRowDark : null]}>
      <Text style={[styles.infoLabel, isDark ? styles.infoLabelDark : null]}>
        {label}
      </Text>

      <Text style={[styles.infoValue, isDark ? styles.infoValueDark : null]}>
        {value || "—"}
      </Text>
    </View>
  );
}

function SectionInfoDetailLivraison({ title, icon, rows, isDark }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <MaterialCommunityIcons name={icon} size={22} color="#3B82F6" />
        <Text style={[styles.sectionTitle, isDark ? styles.sectionTitleDark : null]}>
          {title}
        </Text>
      </View>

      <View style={[styles.card, isDark ? styles.cardDark : null]}>
        {rows.map((row, index) => (
          <LigneInfo
            key={`${row.label}-${index}`}
            label={row.label}
            value={row.value}
            isDark={isDark}
          />
        ))}
      </View>
    </View>
  );
}

export default SectionInfoDetailLivraison;