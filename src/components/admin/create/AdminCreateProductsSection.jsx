import { Text } from "react-native";

import AdminFormSection from "./AdminFormSection";
import AdminProduitRows from "./AdminProduitRows";

import styles from "../../../styles/adminCreateLivraison.styles";

function AdminCreateProductsSection({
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
    <AdminFormSection title={t.sectionProducts} isDark={isDark}>
      {produitsDisponibles.length ? (
        <AdminProduitRows
          produitsSelectionnes={produitsSelectionnes}
          produitsDisponibles={produitsDisponibles}
          updateProduit={updateProduit}
          ajouterProduit={ajouterProduit}
          retirerProduit={retirerProduit}
          ouvrirSelectionProduit={ouvrirSelectionProduit}
          t={t}
          isDark={isDark}
        />
      ) : (
        <Text style={[styles.helperText, isDark ? styles.helperTextDark : null]}>
          {t.noProduct}
        </Text>
      )}
    </AdminFormSection>
  );
}

export default AdminCreateProductsSection;