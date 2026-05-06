import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/mesLivraisons.styles";

function StatCard({ icon, value, label, color, bg, isDark }) {
  return (
    <View style={[styles.statCard, isDark ? styles.statCardDark : null]}>
      <View style={[styles.statIconBox, { backgroundColor: bg }]}>
        <MaterialCommunityIcons name={icon} size={29} color={color} />
      </View>

      <Text style={[styles.statValue, isDark ? styles.statValueDark : null]}>
        {value}
      </Text>

      <Text style={[styles.statLabel, isDark ? styles.statLabelDark : null]}>
        {label}
      </Text>
    </View>
  );
}

function StatistiquesMesLivraisons({ statistiques, isDark, t }) {
  return (
    <View style={styles.statsRow}>
      <StatCard
        icon="package-variant-closed"
        value={statistiques.total}
        label={t.total}
        color="#3B82F6"
        bg="#DBEAFE"
        isDark={isDark}
      />

      <StatCard
        icon="clock-time-four-outline"
        value={statistiques.attente}
        label={t.waiting}
        color="#F59E0B"
        bg="#FEF3C7"
        isDark={isDark}
      />

      <StatCard
        icon="truck-delivery-outline"
        value={statistiques.enCours}
        label={t.inProgress}
        color="#16A34A"
        bg="#DCFCE7"
        isDark={isDark}
      />
    </View>
  );
}

export default StatistiquesMesLivraisons;