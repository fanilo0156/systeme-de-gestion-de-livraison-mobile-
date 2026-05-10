import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/historiqueLivreur.styles";
import {
  formaterDate,
  obtenirDateLivraison,
  obtenirReference,
} from "../../utils/historiqueLivreur.utils";

function StatCard({ icon, value, label, color, bg, isDark, smallValue = false }) {
  return (
    <View style={[styles.statCard, isDark ? styles.statCardDark : null]}>
      <View style={[styles.statIconBox, { backgroundColor: bg }]}>
        <MaterialCommunityIcons name={icon} size={28} color={color} />
      </View>

      <Text
        style={[
          styles.statValue,
          smallValue ? styles.statValueSmall : null,
          isDark ? styles.statValueDark : null,
        ]}
        numberOfLines={2}
      >
        {value}
      </Text>

      <Text style={[styles.statLabel, isDark ? styles.statLabelDark : null]}>
        {label}
      </Text>
    </View>
  );
}

function StatistiquesHistoriqueLivreur({ statistiques, isDark, t }) {
  const derniere = statistiques.derniereLivraison;

  const derniereLabel = derniere
    ? obtenirReference(derniere, t)
    : t.noLastDelivery;

  return (
    <View style={styles.statsRow}>
      <StatCard
        icon="check-circle-outline"
        value={statistiques.totalTerminees}
        label={t.totalCompleted}
        color="#16A34A"
        bg="#DCFCE7"
        isDark={isDark}
      />

      <StatCard
        icon="weight-kilogram"
        value={`${statistiques.totalPoidsLivre} kg`}
        label={t.totalDeliveredWeight}
        color="#3B82F6"
        bg="#DBEAFE"
        isDark={isDark}
      />

      <StatCard
        icon="history"
        value={derniereLabel}
        label={
          derniere
            ? formaterDate(obtenirDateLivraison(derniere), t)
            : t.lastDelivery
        }
        color="#7C3AED"
        bg="#EDE9FE"
        isDark={isDark}
        smallValue
      />
    </View>
  );
}

export default StatistiquesHistoriqueLivreur;