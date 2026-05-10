import { Text, View } from "react-native";

import AdminHistoriqueCard from "./AdminHistoriqueCard";

import {
  AdminHistoriqueEmpty,
  AdminHistoriqueError,
  AdminHistoriqueLoading,
} from "./AdminHistoriqueStates";

import styles from "../../../styles/adminHistorique.styles";

function AdminHistoriqueList({
  livraisons,
  chargement,
  erreur,
  onRetry,
  onVoirDetail,
  t,
  language,
  isDark,
}) {
  if (chargement) {
    return <AdminHistoriqueLoading t={t} isDark={isDark} />;
  }

  if (erreur) {
    return <AdminHistoriqueError erreur={erreur} onRetry={onRetry} t={t} />;
  }

  if (!livraisons.length) {
    return <AdminHistoriqueEmpty t={t} isDark={isDark} />;
  }

  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, isDark ? styles.sectionTitleDark : null]}>
          {t.title}
        </Text>

        <Text style={[styles.resultText, isDark ? styles.resultTextDark : null]}>
          {livraisons.length} {t.results}
        </Text>
      </View>

      {livraisons.map((livraison) => (
        <AdminHistoriqueCard
          key={String(livraison.id)}
          livraison={livraison}
          t={t}
          language={language}
          isDark={isDark}
          onVoirDetail={onVoirDetail}
        />
      ))}
    </View>
  );
}

export default AdminHistoriqueList;