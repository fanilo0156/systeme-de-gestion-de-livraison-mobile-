import { useLayoutEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  View,
} from "react-native";

import StatistiquesHistoriqueLivreur from "../../components/livraison/StatistiquesHistoriqueLivreur";
import FiltresHistoriqueLivreur from "../../components/livraison/FiltresHistoriqueLivreur";
import CarteHistoriqueLivraison from "../../components/livraison/CarteHistoriqueLivraison";
import EtatVideHistoriqueLivreur from "../../components/livraison/EtatVideHistoriqueLivreur";

import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../hooks/useLanguage";
import { useLivreurHistorique } from "../../hooks/useLivreurHistorique";

import historiqueLivreurTranslations from "../../i18n/historiqueLivreur.translations";
import { obtenirId } from "../../utils/historiqueLivreur.utils";
import styles from "../../styles/historiqueLivreur.styles";

function LivreurHistoriqueScreen({ navigation }) {
  const { isDark } = useTheme();
  const { language } = useLanguage();

  const t =
    historiqueLivreurTranslations[language] ||
    historiqueLivreurTranslations.fr;

  const [dateInput, setDateInput] = useState("");

  const {
    livraisonsFiltrees,
    statistiques,
    recherche,
    setRecherche,
    filtrePeriode,
    chargement,
    refreshing,
    erreur,
    actualiser,
    appliquerToutes,
    appliquerAujourdHui,
    appliquerSemaine,
    appliquerMois,
    appliquerDate,
  } = useLivreurHistorique();

  useLayoutEffect(() => {
    navigation.setOptions({
      onRefresh: actualiser,
    });
  }, [navigation, actualiser]);

  function renderHeader() {
    return (
      <>
        {erreur ? (
          <View style={[styles.messageBox, styles.errorBox]}>
            <Text style={styles.errorText}>{erreur}</Text>
          </View>
        ) : null}

        <StatistiquesHistoriqueLivreur
          statistiques={statistiques}
          isDark={isDark}
          t={t}
        />

        <FiltresHistoriqueLivreur
          recherche={recherche}
          setRecherche={setRecherche}
          filtrePeriode={filtrePeriode}
          dateInput={dateInput}
          setDateInput={setDateInput}
          appliquerToutes={appliquerToutes}
          appliquerAujourdHui={appliquerAujourdHui}
          appliquerSemaine={appliquerSemaine}
          appliquerMois={appliquerMois}
          appliquerDate={appliquerDate}
          isDark={isDark}
          t={t}
        />
      </>
    );
  }

  if (chargement) {
    return (
      <View style={[styles.page, isDark ? styles.pageDark : null]}>
        <View style={styles.listContent}>
          <View
            style={[styles.loadingBox, isDark ? styles.loadingBoxDark : null]}
          >
            <ActivityIndicator size="large" color="#16A34A" />

            <Text
              style={[
                styles.loadingText,
                isDark ? styles.loadingTextDark : null,
              ]}
            >
              {t.loading}
            </Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.page, isDark ? styles.pageDark : null]}>
      <FlatList
        data={livraisonsFiltrees}
        keyExtractor={(item, index) => String(obtenirId(item) || index)}
        renderItem={({ item }) => (
          <CarteHistoriqueLivraison
            livraison={item}
            navigation={navigation}
            isDark={isDark}
            t={t}
          />
        )}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          <EtatVideHistoriqueLivreur isDark={isDark} t={t} />
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={actualiser}
            tintColor="#16A34A"
            colors={["#16A34A"]}
          />
        }
      />
    </View>
  );
}

export default LivreurHistoriqueScreen;