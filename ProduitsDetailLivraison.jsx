import { Text, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/livraisonDetail.styles";
import { extraireProduits, obtenirPoids } from "../../utils/livraisonDetail.utils";

function ProduitsDetailLivraison({ livraison, isDark, t }) {
  const produits = extraireProduits(livraison, t);

  return (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <MaterialCommunityIcons
          name="package-variant-closed"
          size={22}
          color="#3B82F6"
        />
        <Text style={[styles.sectionTitle, isDark ? styles.sectionTitleDark : null]}>
          {t.productsToDeliver}
        </Text>
      </View>

      <View style={[styles.productsCard, isDark ? styles.productsCardDark : null]}>
        <View style={[styles.productHeader, isDark ? styles.productHeaderDark : null]}>
          <Text style={[styles.productHeaderText, styles.productNameCol]}>
            {t.product}
          </Text>
          <Text style={[styles.productHeaderText, styles.productSmallCol]}>
            {t.quantity}
          </Text>
          <Text style={[styles.productHeaderText, styles.productSmallCol]}>
            {t.weight}
          </Text>
          <Text style={[styles.productHeaderText, styles.productSmallCol]}>
            {t.total}
          </Text>
        </View>

        {produits.map((item) => (
          <View
            key={String(item.id)}
            style={[styles.productRow, isDark ? styles.productRowDark : null]}
          >
            <Text
              style={[
                styles.productText,
                styles.productNameCol,
                isDark ? styles.productTextDark : null,
              ]}
            >
              {item.nom}
            </Text>

            <View style={styles.productSmallCol}>
              <Text style={[styles.productText, isDark ? styles.productTextDark : null]}>
                {item.quantite}
              </Text>
            </View>

            <View style={styles.productSmallCol}>
              <Text style={[styles.productText, isDark ? styles.productTextDark : null]}>
                {item.poids}
              </Text>
            </View>

            <View style={styles.productSmallCol}>
              <Text style={[styles.productText, isDark ? styles.productTextDark : null]}>
                {item.total}
              </Text>
            </View>
          </View>
        ))}

        <View style={[styles.productFooter, isDark ? styles.productFooterDark : null]}>
          <Text
            style={[
              styles.productFooterLabel,
              isDark ? styles.productFooterLabelDark : null,
            ]}
          >
            {t.totalWeight}
          </Text>

          <Text style={styles.productFooterValue}>{obtenirPoids(livraison)}</Text>
        </View>
      </View>
    </View>
  );
}

export default ProduitsDetailLivraison;