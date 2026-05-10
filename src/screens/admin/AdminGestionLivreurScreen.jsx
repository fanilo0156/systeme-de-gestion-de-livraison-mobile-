import { ScrollView, View } from "react-native";

import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../hooks/useLanguage";
import { useAdminGestionLivreur } from "../../hooks/useAdminGestionLivreur";

import AdminHeaderActions from "../../components/admin/AdminHeaderActions";
import AdminGestionLivreurHeader from "../../components/admin/livreurs/AdminGestionLivreurHeader";
import AdminLivreurStats from "../../components/admin/livreurs/AdminLivreurStats";
import AdminLivreurSearch from "../../components/admin/livreurs/AdminLivreurSearch";
import AdminLivreurNotice from "../../components/admin/livreurs/AdminLivreurNotice";
import AdminLivreurList from "../../components/admin/livreurs/AdminLivreurList";
import AdminLivreurDetailModal from "../../components/admin/livreurs/AdminLivreurDetailModal";
import AdminAssignLivreurModal from "../../components/admin/livreurs/AdminAssignLivreurModal";

import adminGestionLivreurTranslations from "../../i18n/adminGestionLivreur.translations";

import styles from "../../styles/adminGestionLivreur.styles";

function AdminGestionLivreurScreen() {
  const { isDark } = useTheme();
  const { language } = useLanguage();

  const t =
    adminGestionLivreurTranslations[language] ||
    adminGestionLivreurTranslations.fr;

  const {
    livreursAffiches,
    livreurSelectionne,
    recherche,
    chargement,
    messageErreur,
    messageSucces,
    statistiques,

    livreurAssignation,
    livraisonsSansLivreur,
    idLivraisonSelectionnee,
    chargementAssignation,
    assignationEnCours,

    setRecherche,
    ouvrirDetailLivreur,
    fermerDetailLivreur,
    actualiserLivreurs,

    ouvrirAssignation,
    fermerAssignation,
    confirmerAssignation,
    setIdLivraisonSelectionnee,
  } = useAdminGestionLivreur(t);

  return (
    <View style={[styles.page, isDark ? styles.pageDark : null]}>
      <AdminHeaderActions
        onRefresh={actualiserLivreurs}
        refreshing={chargement}
        notifications={[]}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <AdminGestionLivreurHeader t={t} isDark={isDark} />

        <AdminLivreurStats
          statistiques={statistiques}
          t={t}
          isDark={isDark}
        />

        <AdminLivreurSearch
          recherche={recherche}
          setRecherche={setRecherche}
          t={t}
          isDark={isDark}
        />

        <AdminLivreurNotice erreur={messageErreur} succes={messageSucces} />

        <AdminLivreurList
          livreurs={livreursAffiches}
          chargement={chargement}
          t={t}
          isDark={isDark}
          onVoir={ouvrirDetailLivreur}
          onAssigner={ouvrirAssignation}
        />
      </ScrollView>

      <AdminLivreurDetailModal
        livreur={livreurSelectionne}
        t={t}
        isDark={isDark}
        onClose={fermerDetailLivreur}
      />

      <AdminAssignLivreurModal
        livreur={livreurAssignation}
        livraisons={livraisonsSansLivreur}
        idLivraisonSelectionnee={idLivraisonSelectionnee}
        setIdLivraisonSelectionnee={setIdLivraisonSelectionnee}
        chargement={chargementAssignation}
        assignationEnCours={assignationEnCours}
        t={t}
        language={language}
        isDark={isDark}
        onAssigner={confirmerAssignation}
        onClose={fermerAssignation}
      />
    </View>
  );
}

export default AdminGestionLivreurScreen;