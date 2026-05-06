import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/livraisonDetail.styles";

import {
  formaterDate,
  obtenirDatePrevue,
  obtenirDestination,
  obtenirNomLivraison,
  obtenirPriorite,
  obtenirStatut,
  obtenirVehicule,
} from "../../utils/livraisonDetail.utils";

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

function HeroDetailLivraison({ livraison, isDark, t }) {
  const priorite = obtenirPriorite(livraison, t);
  const statut = obtenirStatut(livraison, t);

  return (
    <View style={[styles.hero, isDark ? styles.heroDark : null]}>
      <View style={styles.heroTop}>
        <View style={styles.heroIconBox}>
          <MaterialCommunityIcons
            name="package-variant-closed"
            size={34}
            color="#FFFFFF"
          />
        </View>

        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>{obtenirNomLivraison(livraison, t)}</Text>

          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <MaterialCommunityIcons
              name="map-marker-outline"
              size={17}
              color="#DBEAFE"
            />
            <Text style={[styles.heroDestination, { marginLeft: 6 }]}>
              {obtenirDestination(livraison, t)}
            </Text>
          </View>
        </View>

        <Badge
          label={statut.label}
          color={statut.color}
          bg={statut.bg}
          icon={statut.icon}
        />
      </View>

      <View style={styles.heroMetaRow}>
        <View style={styles.heroMetaItem}>
          <Text style={styles.heroMetaLabel}>{t.priority}</Text>
          <Badge
            label={priorite.label}
            color={priorite.color}
            bg={priorite.bg}
            icon={priorite.icon}
          />
        </View>

        <View style={styles.heroMetaItem}>
          <Text style={styles.heroMetaLabel}>{t.plannedOn}</Text>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <MaterialCommunityIcons
              name="calendar-month-outline"
              size={17}
              color="#FFFFFF"
            />
            <Text style={[styles.heroMetaValue, { marginLeft: 6 }]}>
              {formaterDate(obtenirDatePrevue(livraison), t)}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.heroVehicle}>
        <MaterialCommunityIcons
          name="truck-delivery-outline"
          size={20}
          color="#FFFFFF"
        />
        <Text style={styles.heroVehicleText}>
          {obtenirVehicule(livraison, t)}
        </Text>
      </View>
    </View>
  );
}

export default HeroDetailLivraison;