import { Text, View } from "react-native";

import AdminDetailBadge from "./AdminDetailBadge";

import styles from "../../../styles/adminLivraisonDetail.styles";

function AdminDetailHero({ reference, statut, priorite, t }) {
  return (
    <View style={styles.heroCard}>
      <Text style={styles.heroSmallText}>{t.reference}</Text>

      <Text style={styles.heroTitle} numberOfLines={2}>
        {reference}
      </Text>

      <View style={styles.heroBadges}>
        {statut ? (
          <AdminDetailBadge
            label={statut.label}
            color={statut.color}
            bg={statut.bg}
            icon={statut.icon}
          />
        ) : null}

        {priorite ? (
          <AdminDetailBadge
            label={priorite.label}
            color={priorite.color}
            bg={priorite.bg}
            icon={priorite.icon}
          />
        ) : null}
      </View>
    </View>
  );
}

export default AdminDetailHero;