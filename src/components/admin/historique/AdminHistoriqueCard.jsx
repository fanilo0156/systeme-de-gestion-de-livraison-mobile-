import { Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import {
  formaterDateHistorique,
  obtenirPrioriteHistorique,
  obtenirStatutHistorique,
} from "../../../utils/adminHistorique.utils";

import styles from "../../../styles/adminHistorique.styles";

function Badge({ meta }) {
  return (
    <View style={[styles.badge, { backgroundColor: meta.bg }]}>
      <MaterialCommunityIcons
        name={meta.icon}
        size={15}
        color={meta.color}
        style={{ marginRight: 6 }}
      />

      <Text style={[styles.badgeText, { color: meta.color }]}>
        {meta.label}
      </Text>
    </View>
  );
}

function InfoLine({ icon, text, isDark }) {
  return (
    <View style={styles.infoLine}>
      <MaterialCommunityIcons
        name={icon}
        size={16}
        color={isDark ? "#CBD5E1" : "#64748B"}
      />

      <Text
        style={[styles.infoText, isDark ? styles.infoTextDark : null]}
        numberOfLines={1}
      >
        {text}
      </Text>
    </View>
  );
}

function AdminHistoriqueCard({
  livraison,
  t,
  language,
  isDark,
  onVoirDetail,
}) {
  const statut = obtenirStatutHistorique(livraison, t);
  const priorite = obtenirPrioriteHistorique(livraison.priorite, t);

  return (
    <View style={[styles.card, isDark ? styles.cardDark : null]}>
      <View style={styles.cardTop}>
        <View style={styles.iconBox}>
          <MaterialCommunityIcons
            name="package-variant-closed-check"
            size={30}
            color="#16A34A"
          />
        </View>

        <View style={styles.cardContent}>
          <Text
            style={[styles.cardTitle, isDark ? styles.cardTitleDark : null]}
            numberOfLines={2}
          >
            {livraison.nomLivraison || `${t.delivery} #${livraison.id}`}
          </Text>

          <InfoLine
            icon="map-marker-outline"
            text={`${t.destination}: ${
              livraison.destination || t.notProvided
            }`}
            isDark={isDark}
          />

          <InfoLine
            icon="calendar-check-outline"
            text={`${t.deliveredDate}: ${formaterDateHistorique(
              livraison.dateLivraison,
              language
            )}`}
            isDark={isDark}
          />

          <InfoLine
            icon="account-outline"
            text={`${t.driver}: ${livraison.livreur || t.notProvided}`}
            isDark={isDark}
          />

          <InfoLine
            icon="truck-outline"
            text={`${t.vehicle}: ${livraison.typeVehicule || t.notProvided}`}
            isDark={isDark}
          />
        </View>

        <View style={styles.badgeColumn}>
          <Badge meta={statut} />
          <Badge meta={priorite} />
        </View>
      </View>

      <TouchableOpacity
        activeOpacity={0.84}
        style={[styles.detailButton, isDark ? styles.detailButtonDark : null]}
        onPress={() => onVoirDetail(livraison)}
      >
        <MaterialCommunityIcons name="eye-outline" size={18} color="#2563EB" />
        <Text style={styles.detailText}>{t.viewDetail}</Text>
      </TouchableOpacity>
    </View>
  );
}

export default AdminHistoriqueCard;