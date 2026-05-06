import { useLayoutEffect, useState } from "react";
import { ActivityIndicator, FlatList, RefreshControl, Text, View } from "react-native";

import ConfirmModal from "../../components/common/ConfirmModal";
import StatistiquesMesLivraisons from "../../components/livraison/StatistiquesMesLivraisons";
import FiltresMesLivraisons from "../../components/livraison/FiltresMesLivraisons";
import CarteMesLivraison from "../../components/livraison/CarteMesLivraison";
import EtatVideMesLivraisons from "../../components/livraison/EtatVideMesLivraisons";

import { useMesLivraisons } from "../../hooks/useMesLivraisons";
import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../hooks/useLanguage";

import mesLivraisonsTranslations from "../../i18n/mesLivraisons.translations";
import { obtenirId } from "../../utils/mesLivraisons.utils";
import styles from "../../styles/mesLivraisons.styles";

function MesLivraisonsScreen({ navigation }) {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const t =
    mesLivraisonsTranslations[language] || mesLivraisonsTranslations.fr;

  const [dateInput, setDateInput] = useState("");
  const [livraisonAConfirmer, setLivraisonAConfirmer] = useState(null);

  const {
    livraisonsFiltrees,
    statistiques,
    recherche,
    setRecherche,
    filtreStatut,
    setFiltreStatut,
    filtreTemps,
    chargement,
    refreshing,
    erreur,
    messageSucces,
    confirmationLoading,
    actualiser,
    appliquerFiltreToutes,
    appliquerFiltreAujourdHui,
    appliquerFiltreDate,
    confirmerLivraison,
  } = useMesLivraisons();

  useLayoutEffect(() => {
    navigation.setOptions({
      onRefresh: actualiser,
    });
  }, [navigation, actualiser]);

  async function handleConfirmDelivery() {
    if (!livraisonAConfirmer) return;

    const result = await confirmerLivraison(livraisonAConfirmer);

    if (result.success) {
      setLivraisonAConfirmer(null);
    }
  }

  if (chargement) {
    return (
      <View style={[styles.page, isDark ? styles.pageDark : null]}>
        <View style={styles.listContent}>
          <View style={[styles.loadingBox, isDark ? styles.loadingBoxDark : null]}>
            <ActivityIndicator size="large" color="#3B82F6" />
            <Text style={[styles.loadingText, isDark ? styles.loadingTextDark : null]}>
              {t.myDeliveriesLoading}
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
        keyExtractor={(item) => String(obtenirId(item))}
        renderItem={({ item }) => (
          <CarteMesLivraison
            livraison={item}
            navigation={navigation}
            isDark={isDark}
            t={t}
            onOpenConfirmation={setLivraisonAConfirmer}
          />
        )}
        ListHeaderComponent={
          <>
            {erreur ? (
              <View style={[styles.messageBox, styles.errorBox]}>
                <Text style={styles.errorText}>{erreur}</Text>
              </View>
            ) : null}

            {messageSucces ? (
              <View style={[styles.messageBox, styles.successBox]}>
                <Text style={styles.successText}>{t.deliveryConfirmedSuccess}</Text>
              </View>
            ) : null}

            <StatistiquesMesLivraisons
              statistiques={statistiques}
              isDark={isDark}
              t={t}
            />

            <FiltresMesLivraisons
              recherche={recherche}
              setRecherche={setRecherche}
              filtreStatut={filtreStatut}
              setFiltreStatut={setFiltreStatut}
              filtreTemps={filtreTemps}
              dateInput={dateInput}
              setDateInput={setDateInput}
              appliquerFiltreToutes={appliquerFiltreToutes}
              appliquerFiltreAujourdHui={appliquerFiltreAujourdHui}
              appliquerFiltreDate={appliquerFiltreDate}
              isDark={isDark}
              t={t}
            />
          </>
        }
        ListEmptyComponent={
          <EtatVideMesLivraisons isDark={isDark} t={t} />
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={actualiser}
            tintColor="#3B82F6"
            colors={["#3B82F6"]}
          />
        }
      />

      <ConfirmModal
        visible={Boolean(livraisonAConfirmer)}
        title={t.confirmDeliveryTitle}
        message={t.confirmDeliveryMessage}
        confirmText={t.confirm}
        cancelText={t.cancel}
        loading={confirmationLoading}
        onCancel={() => setLivraisonAConfirmer(null)}
        onConfirm={handleConfirmDelivery}
      />
    </View>
  );
}

export default MesLivraisonsScreen;