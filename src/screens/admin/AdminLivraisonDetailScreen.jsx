import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../hooks/useLanguage";
import { useAdminLivraisonDetail } from "../../hooks/useAdminLivraisonDetail";

import AdminDetailHero from "../../components/admin/livraison/AdminDetailHero";
import AdminDetailRow from "../../components/admin/livraison/AdminDetailRow";
import AdminDetailSection from "../../components/admin/livraison/AdminDetailSection";
import {
  AdminDetailError,
  AdminDetailLoading,
} from "../../components/admin/livraison/AdminDetailStates";

import adminLivraisonDetailTranslations from "../../i18n/adminLivraisonDetail.translations";

import {
  obtenirDateLivraisonDetail,
  obtenirIdLivraisonDetail,
  obtenirPoidsLivraisonDetail,
  obtenirReferenceLivraisonDetail,
  obtenirVehiculeLivraisonDetail,
} from "../../utils/adminLivraisonDetail.utils";

import styles from "../../styles/adminLivraisonDetail.styles";

function AdminLivraisonDetailScreen({ route, navigation }) {
  const { isDark } = useTheme();
  const { language } = useLanguage();

  const t =
    adminLivraisonDetailTranslations[language] ||
    adminLivraisonDetailTranslations.fr;

  const {
    livraison,
    chargement,
    erreur,
    statut,
    priorite,
    chargerDetail,
  } = useAdminLivraisonDetail(route, t);

  return (
    <View style={[styles.page, isDark ? styles.pageDark : null]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <TouchableOpacity
          activeOpacity={0.82}
          onPress={() => navigation.goBack()}
          style={[styles.backButton, isDark ? styles.backButtonDark : null]}
        >
          <MaterialCommunityIcons
            name="arrow-left"
            size={22}
            color="#2563EB"
            style={styles.backIcon}
          />

          <Text style={[styles.backText, isDark ? styles.backTextDark : null]}>
            {t.back}
          </Text>
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={[styles.subtitle, isDark ? styles.subtitleDark : null]}>
            {t.subtitle}
          </Text>

          <Text style={[styles.title, isDark ? styles.titleDark : null]}>
            {t.title}
          </Text>
        </View>

        {chargement ? (
          <AdminDetailLoading t={t} isDark={isDark} />
        ) : erreur ? (
          <AdminDetailError
            t={t}
            erreur={erreur}
            onRetry={chargerDetail}
          />
        ) : livraison ? (
          <>
            <AdminDetailHero
              reference={obtenirReferenceLivraisonDetail(livraison, t)}
              statut={statut}
              priorite={priorite}
              t={t}
            />

            <AdminDetailSection title={t.mainInfo} isDark={isDark}>
              <AdminDetailRow
                icon="map-marker-outline"
                label={t.destination}
                value={livraison.destination || t.notProvided}
                isDark={isDark}
              />

              <AdminDetailRow
                icon="text-box-outline"
                label={t.description}
                value={livraison.description || t.notProvided}
                isDark={isDark}
              />

              <AdminDetailRow
                icon="calendar-month-outline"
                label={t.plannedDate}
                value={obtenirDateLivraisonDetail(
                  livraison.datePrevueLivraison ||
                    livraison.date_prevue_livraison,
                  t,
                  language
                )}
                isDark={isDark}
              />
            </AdminDetailSection>

            <AdminDetailSection title={t.technicalInfo} isDark={isDark}>
              <AdminDetailRow
                icon="truck-outline"
                label={t.vehicle}
                value={obtenirVehiculeLivraisonDetail(livraison, t)}
                isDark={isDark}
              />

              <AdminDetailRow
                icon="weight-kilogram"
                label={t.weight}
                value={obtenirPoidsLivraisonDetail(livraison, t)}
                isDark={isDark}
              />

              <AdminDetailRow
                icon="calendar-plus"
                label={t.createdDate}
                value={obtenirDateLivraisonDetail(
                  livraison.dateCreation || livraison.date_creation,
                  t,
                  language
                )}
                isDark={isDark}
              />

              <AdminDetailRow
                icon="calendar-check"
                label={t.deliveredDate}
                value={obtenirDateLivraisonDetail(
                  livraison.dateHeureLivraison ||
                    livraison.date_heure_livraison,
                  t,
                  language
                )}
                isDark={isDark}
              />

              <AdminDetailRow
                icon="identifier"
                label="ID"
                value={String(obtenirIdLivraisonDetail(livraison) || t.notProvided)}
                isDark={isDark}
              />

              <AdminDetailRow
                icon="shield-account-outline"
                label={t.adminId}
                value={String(livraison.idAdmin || t.notProvided)}
                isDark={isDark}
              />

              <AdminDetailRow
                icon="account-outline"
                label={t.driverId}
                value={String(livraison.idLivreur || t.notProvided)}
                isDark={isDark}
              />

              <AdminDetailRow
                icon="star-outline"
                label={t.score}
                value={String(livraison.score ?? t.notProvided)}
                isDark={isDark}
              />
            </AdminDetailSection>
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}

export default AdminLivraisonDetailScreen;