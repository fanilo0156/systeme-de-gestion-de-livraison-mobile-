import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import AdminSelectButton from "./AdminSelectButton";

import styles from "../../../styles/adminCreateLivraison.styles";

function trouverNomProduit(produits, idProduit, t) {
  const produit = produits.find((item) => String(item.id) === String(idProduit));
  return produit?.nom || t.selectProduct;
}

function AdminProduitRows({
  produitsSelectionnes,
  produitsDisponibles,
  updateProduit,
  ajouterProduit,
  retirerProduit,
  ouvrirSelectionProduit,
  t,
  isDark,
}) {
  return (
    <>
      {produitsSelectionnes.map((item, index) => (
        <View
          key={`produit-${index}`}
          style={[styles.productCard, isDark ? styles.productCardDark : null]}
        >
          <View style={styles.productTop}>
            <Text style={[styles.productTitle, isDark ? styles.productTitleDark : null]}>
              {t.product} {index + 1}
            </Text>

            {produitsSelectionnes.length > 1 ? (
              <TouchableOpacity onPress={() => retirerProduit(index)}>
                <Text style={styles.removeText}>{t.remove}</Text>
              </TouchableOpacity>
            ) : null}
          </View>

          <Text style={[styles.label, isDark ? styles.labelDark : null]}>
            {t.product}
          </Text>

          <AdminSelectButton
            value={
              item.idProduit
                ? trouverNomProduit(produitsDisponibles, item.idProduit, t)
                : ""
            }
            placeholder={t.selectProduct}
            onPress={() => ouvrirSelectionProduit(index)}
            isDark={isDark}
          />

          <Text style={[styles.label, isDark ? styles.labelDark : null]}>
            {t.quantity}
          </Text>

          <TextInput
            value={String(item.quantite)}
            onChangeText={(value) => updateProduit(index, "quantite", value)}
            keyboardType="numeric"
            placeholder="1"
            placeholderTextColor="#94A3B8"
            style={[styles.input, isDark ? styles.inputDark : null]}
          />
        </View>
      ))}

      <TouchableOpacity
        activeOpacity={0.84}
        style={[styles.addButton, isDark ? styles.addButtonDark : null]}
        onPress={ajouterProduit}
      >
        <MaterialCommunityIcons
          name="plus-circle-outline"
          size={21}
          color="#2563EB"
        />

        <Text style={styles.addText}>{t.addProduct}</Text>
      </TouchableOpacity>
    </>
  );
}

export default AdminProduitRows;