import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../../styles/adminGestionLivreur.styles";

function StatCard({ icon, label, value, color, bg, isDark }) {
  return (
    <View style={[styles.statCard, isDark ? styles.statCardDark : null]}>
      <View style={[styles.statIcon, { backgroundColor: bg }]}>
        <MaterialCommunityIcons name={icon} size={24} color={color} />
      </View>

      <Text style={[styles.statLabel, isDark ? styles.statLabelDark : null]}>
        {label}
      </Text>

      <Text style={[styles.statValue, isDark ? styles.statValueDark : null]}>
        {value}
      </Text>
    </View>
  );
}

function AdminLivreurStats({ statistiques, t, isDark }) {
  return (
    <View style={styles.statsGrid}>
      <StatCard
        icon="account-group-outline"
        label={t.totalDrivers}
        value={statistiques.total}
        color="#2563EB"
        bg="#DBEAFE"
        isDark={isDark}
      />

      <StatCard
        icon="check-circle-outline"
        label={t.availableDrivers}
        value={statistiques.available}
        color="#047857"
        bg="#DCFCE7"
        isDark={isDark}
      />

      <StatCard
        icon="close-circle-outline"
        label={t.unavailableDrivers}
        value={statistiques.unavailable}
        color="#B91C1C"
        bg="#FEE2E2"
        isDark={isDark}
      />

      <StatCard
        icon="help-circle-outline"
        label={t.unknownDrivers}
        value={statistiques.unknown}
        color="#64748B"
        bg="#E2E8F0"
        isDark={isDark}
      />
    </View>
  );
}

export default AdminLivreurStats;