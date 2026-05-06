import { Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/mesLivraisons.styles";

import {
  formaterDate,
  obtenirDatePrevue,
  obtenirDestination,
  obtenirId,
  obtenirNom,
  obtenirPoids,
  obtenirPriorite,
  obtenirProduits,
  obtenirStatut,
  obtenirVehicule,
} from "../../utils/mesLivraisons.utils";

function Badge({ label, color, bg, icon }) {
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      {icon ? (
        <MaterialCommunityIcons
          name={icon}
          size={14}
          color={color}
          style={{ marginRight: 5 }}
        />
      ) : null}

      <Text style={[styles.badgeText, { color }]}>{label}</Text>
    </View>
  );
}

function CarteMesLivraison({
  livraison,
  navigation,
  isDark,
  t,
  onOpenConfirmation,
}) {
  const idLivraison = obtenirId(livraison);
  const statut = obtenirStatut(livraison, t);
  const priorite = obtenirPriorite(livraison, t);

  function ouvrirDetailLivraison() {
    navigation.navigate("LivreurLivraisonDetail", {
      idLivraison,
      livraisonInitiale: livraison,
    });
  }

  function ouvrirUpdateStatut() {
    navigation.navigate("UpdateStatut", {
      idLivraison,
      livraisonInitiale: livraison,
    });
  }

  function ouvrirConfirmation() {
    if (typeof onOpenConfirmation === "function") {
      onOpenConfirmation(livraison);
    }
  }

  return (
    <View style={[styles.card, isDark ? styles.cardDark : null]}>
      <View style={styles.cardTop}>
        <View style={[styles.iconBox, { backgroundColor: "#DBEAFE" }]}>
          <MaterialCommunityIcons
            name="truck-delivery-outline"
            size={38}
            color="#3B82F6"
          />
        </View>

        <View style={styles.content}>
          <Text style={[styles.cardTitle, isDark ? styles.cardTitleDark : null]}>
            {obtenirNom(livraison, t)}
          </Text>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="map-marker"
              size={18}
              color="#3B82F6"
            />

            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {obtenirDestination(livraison, t)}
            </Text>
          </View>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="calendar-month-outline"
              size={18}
              color={isDark ? "#CBD5E1" : "#334155"}
            />

            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {formaterDate(obtenirDatePrevue(livraison), t)}
            </Text>
          </View>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="truck-outline"
              size={18}
              color={isDark ? "#CBD5E1" : "#334155"}
            />

            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {obtenirVehicule(livraison, t)}
            </Text>
          </View>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="package-variant-closed"
              size={18}
              color={isDark ? "#CBD5E1" : "#334155"}
            />

            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {obtenirProduits(livraison, t)} • {obtenirPoids(livraison)}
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

      <View style={styles.actions}>
        <TouchableOpacity
          style={[
            styles.secondaryAction,
            isDark ? styles.secondaryActionDark : null,
          ]}
          onPress={ouvrirDetailLivraison}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons
            name="eye-outline"
            size={18}
            color={isDark ? "#60A5FA" : "#3B82F6"}
          />

          <Text
            style={[
              styles.secondaryText,
              isDark ? styles.secondaryTextDark : null,
            ]}
          >
            {t.viewDetails}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.primaryAction}
          onPress={ouvrirUpdateStatut}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons
            name="pencil-outline"
            size={18}
            color="#FFFFFF"
          />

          <Text style={styles.primaryText}>{t.updateStatus}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.confirmAction}
          onPress={ouvrirConfirmation}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons
            name="check-circle-outline"
            size={18}
            color="#FFFFFF"
          />

          <Text style={styles.primaryText}>{t.confirmDelivery}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default CarteMesLivraison;