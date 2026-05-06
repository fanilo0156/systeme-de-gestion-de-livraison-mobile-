import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/livraisonDetail.styles";
import {
  obtenirLivreur,
  obtenirTelephoneLivreur,
} from "../../utils/livraisonDetail.utils";

function CarteAssigneDetailLivraison({ livraison, isDark, t }) {
  const livreur = obtenirLivreur(livraison, t);
  const telephone = obtenirTelephoneLivreur(livraison);

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <MaterialCommunityIcons
          name="account-outline"
          size={22}
          color="#3B82F6"
        />
        <Text style={[styles.sectionTitle, isDark ? styles.sectionTitleDark : null]}>
          {t.assignedTo}
        </Text>
      </View>

      <View style={[styles.assignedCard, isDark ? styles.assignedCardDark : null]}>
        <View style={styles.avatar}>
          <MaterialCommunityIcons name="account" size={34} color="#FFFFFF" />
        </View>

        <View style={{ flex: 1 }}>
          <Text
            style={[styles.assignedName, isDark ? styles.assignedNameDark : null]}
          >
            {livreur}
          </Text>

          <Text
            style={[
              styles.assignedSubtitle,
              isDark ? styles.assignedSubtitleDark : null,
            ]}
          >
            {t.assignedDriver}
          </Text>

          {telephone ? (
            <Text
              style={[
                styles.assignedSubtitle,
                isDark ? styles.assignedSubtitleDark : null,
              ]}
            >
              {telephone}
            </Text>
          ) : null}
        </View>

        <MaterialCommunityIcons
          name="phone"
          size={25}
          color="#3B82F6"
        />
      </View>
    </View>
  );
}

export default CarteAssigneDetailLivraison;