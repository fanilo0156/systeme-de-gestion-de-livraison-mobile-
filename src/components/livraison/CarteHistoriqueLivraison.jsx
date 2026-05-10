import { Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/historiqueLivreur.styles";

import {
  formaterDate,
  obtenirDateLivraison,
  obtenirDatePrevue,
  obtenirDestination,
  obtenirId,
  obtenirPoids,
  obtenirPriorite,
  obtenirProduits,
  obtenirReference,
  obtenirStatut,
  obtenirVehicule,
} from "../../utils/historiqueLivreur.utils";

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

function CarteHistoriqueLivraison({ livraison, navigation, isDark, t }) {
  const idLivraison = obtenirId(livraison);
  const statut = obtenirStatut(livraison, t);
  const priorite = obtenirPriorite(livraison, t);

  function ouvrirDetail() {
    navigation.navigate("LivreurLivraisonDetail", {
      idLivraison,
      livraisonInitiale: livraison,
    });
  }

  return (
    <View style={[styles.card, isDark ? styles.cardDark : null]}>
      <View style={styles.cardTop}>
        <View style={styles.iconBox}>
          <MaterialCommunityIcons
            name="check-decagram-outline"
            size={36}
            color="#16A34A"
          />
        </View>

        <View style={styles.content}>
          <Text style={[styles.cardTitle, isDark ? styles.cardTitleDark : null]}>
            {obtenirReference(livraison, t)}
          </Text>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="map-marker"
              size={18}
              color="#16A34A"
            />

            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {obtenirDestination(livraison, t)}
            </Text>
          </View>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="calendar-check-outline"
              size={18}
              color={isDark ? "#CBD5E1" : "#334155"}
            />

            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {formaterDate(obtenirDateLivraison(livraison), t, true)}
            </Text>
          </View>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="calendar-month-outline"
              size={18}
              color={isDark ? "#CBD5E1" : "#334155"}
            />

            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {t.plannedDate} : {formaterDate(obtenirDatePrevue(livraison), t)}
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

            <Text
              style={[styles.infoText, isDark ? styles.infoTextDark : null]}
              numberOfLines={2}
            >
              {obtenirProduits(livraison, t)}
            </Text>
          </View>

          <View style={styles.infoLine}>
            <MaterialCommunityIcons
              name="weight-kilogram"
              size={18}
              color={isDark ? "#CBD5E1" : "#334155"}
            />

            <Text style={[styles.infoText, isDark ? styles.infoTextDark : null]}>
              {obtenirPoids(livraison)}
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
          onPress={ouvrirDetail}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons
            name="eye-outline"
            size={18}
            color={isDark ? "#4ADE80" : "#16A34A"}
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
      </View>
    </View>
  );
}

export default CarteHistoriqueLivraison;