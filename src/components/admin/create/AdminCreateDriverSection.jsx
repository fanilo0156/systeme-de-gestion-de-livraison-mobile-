import { Text } from "react-native";

import AdminFormSection from "./AdminFormSection";
import AdminSelectButton from "./AdminSelectButton";

import styles from "../../../styles/adminCreateLivraison.styles";

function AdminCreateDriverSection({
  livreursDisponibles,
  livreurLabel,
  livreurOptions,
  updateField,
  ouvrirModal,
  t,
  isDark,
}) {
  return (
    <AdminFormSection title={t.sectionDriver} isDark={isDark}>
      <Text style={[styles.helperText, isDark ? styles.helperTextDark : null]}>
        {t.driverHelp}
      </Text>

      <Text style={[styles.label, isDark ? styles.labelDark : null]}>
        {t.selectDriver}
      </Text>

      {livreursDisponibles.length ? (
        <AdminSelectButton
          value={livreurLabel}
          placeholder={t.selectDriver}
          onPress={() =>
            ouvrirModal(t.selectDriver, livreurOptions, (item) =>
              updateField("idLivreur", item.value)
            )
          }
          isDark={isDark}
        />
      ) : (
        <Text style={[styles.helperText, isDark ? styles.helperTextDark : null]}>
          {t.noDriver}
        </Text>
      )}
    </AdminFormSection>
  );
}

export default AdminCreateDriverSection;