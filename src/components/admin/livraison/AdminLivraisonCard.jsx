import { Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import {
  obtenirDateLivraison,
  obtenirDestinationLivraison,
  obtenirIdLivraison,
  obtenirPoidsLivraison,
  obtenirPrioriteLivraison,
  obtenirReferenceLivraison,
  obtenirStatutLivraison,
  obtenirVehiculeLivraison,
} from "../../../utils/adminLivraisons.utils";

import styles from "../../../styles/adminLivraisons.styles";

function Badge({ label, color, bg, icon }) {
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <MaterialCommunityIcons
        name={icon}
        size={14}
        color={color}
        style={{ marginRight: 5 }}
      />

      <Text style={[styles.badgeText, { color }]}>{label}</Text>
    </View>
  );
}

function AdminLivraisonCard({ livraison, navigation, isDark, t }) {
  const statut = obtenirStatutLivraison(livraison, t);
  const priorite = obtenirPrioriteLivraison(livraison, t);

  function ouvrirDetail() {
    navigation.navigate("AdminLivraisonDetail", {
      idLivraison: obtenirIdLivraison(livraison),
      livraisonInitiale: livraison,
    });
  }

  return (
    <TouchableOpacity
      style={[styles.deliveryCard, isDark ? styles.deliveryCardDark : null]}
      onPress={ouvrirDetail}
      activeOpacity={0.84}
    >
      <View style={styles.deliveryTop}>
        <View style={styles.deliveryIconBox}>
          <MaterialCommunityIcons
            name="package-variant-closed"
            size={30}
            color="#2563EB"
          />
        </View>

        <View style={styles.deliveryContent}>
          <Text
            style={[
              styles.deliveryTitle,
              isDark ? styles.deliveryTitleDark : null,
            ]}
            numberOfLines={1}
          >
            {obtenirReferenceLivraison(livraison, t)}
          </Text>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="map-marker-outline"
              size={17}
              color={isDark ? "#CBD5E1" : "#64748B"}
            />

            <Text
              style={[styles.infoText, isDark ? styles.infoTextDark : null]}
              numberOfLines={1}
            >
              {obtenirDestinationLivraison(livraison, t)}
            </Text>
          </View>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="calendar-month-outline"
              size={17}
              color={isDark ? "#CBD5E1" : "#64748B"}
            />

            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {obtenirDateLivraison(livraison, t)}
            </Text>
          </View>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="truck-outline"
              size={17}
              color={isDark ? "#CBD5E1" : "#64748B"}
            />

            <Text
              style={[styles.infoText, isDark ? styles.infoTextDark : null]}
              numberOfLines={1}
            >
              {obtenirVehiculeLivraison(livraison, t)} •{" "}
              {obtenirPoidsLivraison(livraison, t)}
            </Text>
          </View>
        </View>

        <View style={styles.badgeColumn}>
          <Badge
            label={statut.label}
            color={statut.color}
            bg={statut.bg}
            icon={statut.icon}
          />

          <Badge
            label={priorite.label}
            color={priorite.color}
            bg={priorite.bg}
            icon={priorite.icon}
          />
        </View>
      </View>

      <TouchableOpacity
        activeOpacity={0.84}
        style={[styles.detailButton, isDark ? styles.detailButtonDark : null]}
        onPress={ouvrirDetail}
      >
        <MaterialCommunityIcons name="eye-outline" size={18} color="#2563EB" />
        <Text style={styles.detailText}>{t.viewDetail}</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

export default AdminLivraisonCard;