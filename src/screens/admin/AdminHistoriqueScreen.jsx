import { ScrollView, View } from "react-native";

import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../hooks/useLanguage";
import { useAdminHistorique } from "../../hooks/useAdminHistorique";

import AdminHeaderActions from "../../components/admin/AdminHeaderActions";
import AdminHistoriqueHeader from "../../components/admin/historique/AdminHistoriqueHeader";
import AdminHistoriqueStats from "../../components/admin/historique/AdminHistoriqueStats";
import AdminHistoriqueSearch from "../../components/admin/historique/AdminHistoriqueSearch";
import AdminHistoriqueFilters from "../../components/admin/historique/AdminHistoriqueFilters";
import AdminHistoriqueList from "../../components/admin/historique/AdminHistoriqueList";

import adminHistoriqueTranslations from "../../i18n/adminHistorique.translations";

import styles from "../../styles/adminHistorique.styles";

function AdminHistoriqueScreen({ navigation }) {
  const { isDark } = useTheme();
  const { language } = useLanguage();

  const t =
    adminHistoriqueTranslations[language] || adminHistoriqueTranslations.fr;

  const {
    livraisonsAffichees,
    statistiques,
    recherche,
    filtre,
    chargement,
    erreur,
    actualiserHistorique,
    setRecherche,
    setFiltre,
  } = useAdminHistorique(t, language);

  function ouvrirDetail(livraison) {
    navigation.navigate("AdminLivraisonDetail", {
      idLivraison: livraison.id,
      livraisonInitiale: livraison.raw || livraison,
    });
  }

  return (
    <View style={[styles.page, isDark ? styles.pageDark : null]}>
      <AdminHeaderActions
        onRefresh={actualiserHistorique}
        refreshing={chargement}
        notifications={[]}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <AdminHistoriqueHeader t={t} isDark={isDark} />

        <AdminHistoriqueStats
          statistiques={statistiques}
          t={t}
          isDark={isDark}
        />

        <AdminHistoriqueSearch
          recherche={recherche}
          setRecherche={setRecherche}
          t={t}
          isDark={isDark}
        />

        <AdminHistoriqueFilters
          filtre={filtre}
          setFiltre={setFiltre}
          statistiques={statistiques}
          t={t}
          isDark={isDark}
        />

        <AdminHistoriqueList
          livraisons={livraisonsAffichees}
          chargement={chargement}
          erreur={erreur}
          onRetry={actualiserHistorique}
          onVoirDetail={ouvrirDetail}
          t={t}
          language={language}
          isDark={isDark}
        />
      </ScrollView>
    </View>
  );
}

export default AdminHistoriqueScreen;