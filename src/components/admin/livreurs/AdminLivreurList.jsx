import { ActivityIndicator, Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import AdminLivreurCard from "./AdminLivreurCard";

import styles from "../../../styles/adminGestionLivreur.styles";

function AdminLivreurList({
  livreurs,
  chargement,
  t,
  isDark,
  onVoir,
  onAssigner,
}) {
  if (chargement) {
    return (
      <View style={[styles.loadingCard, isDark ? styles.loadingCardDark : null]}>
        <ActivityIndicator size="large" color="#2563EB" />

        <Text style={[styles.loadingText, isDark ? styles.loadingTextDark : null]}>
          {t.loading}
        </Text>
      </View>
    );
  }

  if (!livreurs.length) {
    return (
      <View style={[styles.emptyCard, isDark ? styles.emptyCardDark : null]}>
        <MaterialCommunityIcons
          name="account-off-outline"
          size={44}
          color="#94A3B8"
        />

        <Text style={[styles.emptyText, isDark ? styles.emptyTextDark : null]}>
          {t.empty}
        </Text>
      </View>
    );
  }

  return (
    <>
      {livreurs.map((livreur) => (
        <AdminLivreurCard
          key={String(livreur.id)}
          livreur={livreur}
          t={t}
          isDark={isDark}
          onVoir={onVoir}
          onAssigner={onAssigner}
        />
      ))}
    </>
  );
}

export default AdminLivreurList;