import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../../styles/adminHistorique.styles";

function StatCard({ icon, label, value, subText, color, bg, isDark }) {
  return (
    <View style={[styles.statCard, isDark ? styles.statCardDark : null]}>
      <View style={[styles.statIconBox, { backgroundColor: bg }]}>
        <MaterialCommunityIcons name={icon} size={24} color={color} />
      </View>

      <Text style={[styles.statLabel, isDark ? styles.statLabelDark : null]}>
        {label}
      </Text>

      <Text style={[styles.statValue, isDark ? styles.statValueDark : null]}>
        {value}
      </Text>

      {subText ? (
        <Text
          style={[styles.statSubText, isDark ? styles.statSubTextDark : null]}
          numberOfLines={1}
        >
          {subText}
        </Text>
      ) : null}
    </View>
  );
}

function AdminHistoriqueStats({ statistiques, t, isDark }) {
  return (
    <View style={styles.statsGrid}>
      <StatCard
        icon="check-all"
        label={t.totalCompleted}
        value={statistiques.total}
        color="#16A34A"
        bg="#DCFCE7"
        isDark={isDark}
      />

      <StatCard
        icon="calendar-today"
        label={t.completedToday}
        value={statistiques.today}
        color="#2563EB"
        bg="#DBEAFE"
        isDark={isDark}
      />

      <StatCard
        icon="calendar-week"
        label={t.completedWeek}
        value={statistiques.week}
        color="#7C3AED"
        bg="#EDE9FE"
        isDark={isDark}
      />

      <StatCard
        icon="calendar-month-outline"
        label={t.completedMonth}
        value={statistiques.month}
        subText={statistiques.lastDate}
        color="#EA580C"
        bg="#FFEDD5"
        isDark={isDark}
      />
    </View>
  );
}

export default AdminHistoriqueStats;