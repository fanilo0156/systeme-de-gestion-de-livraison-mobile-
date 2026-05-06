import { useLayoutEffect } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import HeroDetailLivraison from "../../components/livraison/HeroDetailLivraison";
import SectionInfoDetailLivraison from "../../components/livraison/SectionInfoDetailLivraison";
import ProduitsDetailLivraison from "../../components/livraison/ProduitsDetailLivraison";
import CarteAssigneDetailLivraison from "../../components/livraison/CarteAssigneDetailLivraison";

import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../hooks/useLanguage";
import { useLivraisonDetail } from "../../hooks/useLivraisonDetail";

import livraisonDetailTranslations from "../../i18n/livraisonDetail.translations";
import styles from "../../styles/livraisonDetail.styles";

import {
  formaterDate,
  obtenirCreatedAt,
  obtenirDateLivraison,
  obtenirDatePrevue,
  obtenirDescription,
  obtenirDestination,
  obtenirIdLivraison,
  obtenirNomLivraison,
  obtenirPoids,
  obtenirPriorite,
  obtenirStatut,
  obtenirUpdatedAt,
  obtenirVehicule,
} from "../../utils/livraisonDetail.utils";

function LivreurLivraisonDetailScreen({ navigation, route }) {
  const { isDark } = useTheme();
  const { language } = useLanguage();

  const t =
    livraisonDetailTranslations[language] || livraisonDetailTranslations.fr;

  const idLivraison = route?.params?.idLivraison;
  const livraisonInitiale = route?.params?.livraisonInitiale || null;

  const { livraison, chargement, refreshing, erreur, actualiser } =
    useLivraisonDetail(idLivraison, livraisonInitiale);
    console.log("DETAIL LIVRAISON:", livraison);

  useLayoutEffect(() => {
    navigation.setOptions({
      onRefresh: actualiser,
    });
  }, [navigation, actualiser]);

  if (chargement) {
    return (
      <View style={[styles.page, isDark ? styles.pageDark : null]}>
        <View style={styles.content}>
          <View
            style={[styles.loadingBox, isDark ? styles.loadingBoxDark : null]}
          >
            <ActivityIndicator size="large" color="#3B82F6" />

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

  if (!livraison && erreur) {
    return (
      <View style={[styles.page, isDark ? styles.pageDark : null]}>
        <View style={styles.content}>
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{erreur}</Text>

            <TouchableOpacity style={styles.retryButton} onPress={actualiser}>
              <Text style={styles.retryText}>{t.retry}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  if (!livraison) {
    return (
      <View style={[styles.page, isDark ? styles.pageDark : null]}>
        <View style={styles.content}>
          <View
            style={[styles.loadingBox, isDark ? styles.loadingBoxDark : null]}
          >
            <Text
              style={[
                styles.loadingText,
                isDark ? styles.loadingTextDark : null,
              ]}
            >
              {t.deliveryNotFound}
            </Text>
          </View>
        </View>
      </View>
    );
  }

  const statut = obtenirStatut(livraison, t);
  const priorite = obtenirPriorite(livraison, t);
  const livraisonId = obtenirIdLivraison(livraison) || idLivraison;

  const rowsGeneral = [
    {
      label: t.deliveryId,
      value: livraisonId ? `#${livraisonId}` : "—",
    },
    {
      label: t.destination,
      value: obtenirDestination(livraison, t),
    },
    {
      label: t.plannedDate,
      value: formaterDate(obtenirDatePrevue(livraison), t, true),
    },
    {
      label: t.deliveryDate,
      value: formaterDate(obtenirDateLivraison(livraison), t, true),
    },
    {
      label: t.currentStatus,
      value: statut.label,
    },
    {
      label: t.priority,
      value: priorite.label,
    },
    {
      label: t.vehicle,
      value: obtenirVehicule(livraison, t),
    },
    {
      label: t.totalWeight,
      value: obtenirPoids(livraison),
    },
  ];

  const rowsSupp = [
    {
      label: t.deliveryName,
      value: obtenirNomLivraison(livraison, t),
    },
    {
      label: t.deliveryId,
      value: livraisonId ? `#${livraisonId}` : "—",
    },
    {
      label: t.createdAt,
      value: formaterDate(obtenirCreatedAt(livraison), t, true),
    },
    {
      label: t.updatedAt,
      value: formaterDate(obtenirUpdatedAt(livraison), t, true),
    },
  ];

  return (
    <View style={[styles.page, isDark ? styles.pageDark : null]}>
      <ScrollView
        contentContainerStyle={styles.content}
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
      >
        <HeroDetailLivraison livraison={livraison} isDark={isDark} t={t} />

        <SectionInfoDetailLivraison
          title={t.generalInfo}
          icon="clipboard-text-outline"
          rows={rowsGeneral}
          isDark={isDark}
        />

        <ProduitsDetailLivraison livraison={livraison} isDark={isDark} t={t} />

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons
              name="text-box-outline"
              size={22}
              color="#3B82F6"
            />

            <Text
              style={[
                styles.sectionTitle,
                isDark ? styles.sectionTitleDark : null,
              ]}
            >
              {t.description}
            </Text>
          </View>

          <View
            style={[
              styles.descriptionBox,
              isDark ? styles.descriptionBoxDark : null,
            ]}
          >
            <Text
              style={[
                styles.descriptionText,
                isDark ? styles.descriptionTextDark : null,
              ]}
            >
              {obtenirDescription(livraison, t)}
            </Text>
          </View>
        </View>

        <CarteAssigneDetailLivraison
          livraison={livraison}
          isDark={isDark}
          t={t}
        />

        <SectionInfoDetailLivraison
          title={t.additionalInfo}
          icon="information-outline"
          rows={rowsSupp}
          isDark={isDark}
        />

        <View
          style={[styles.importantBox, isDark ? styles.importantBoxDark : null]}
        >
          <MaterialCommunityIcons
            name="information-outline"
            size={22}
            color="#3B82F6"
            style={{ marginRight: 10, marginTop: 2 }}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.importantTitle}>{t.important}</Text>

            <Text
              style={[
                styles.importantText,
                isDark ? styles.importantTextDark : null,
              ]}
            >
              {t.importantText}
            </Text>
          </View>
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.backButton, isDark ? styles.backButtonDark : null]}
            onPress={() => navigation.goBack()}
            activeOpacity={0.82}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={19}
              color={isDark ? "#60A5FA" : "#3B82F6"}
            />

            <Text
              style={[
                styles.backButtonText,
                isDark ? styles.backButtonTextDark : null,
              ]}
            >
              {t.backToDeliveries}
            </Text>
          </TouchableOpacity>

          {!statut.isDone ? (
            <TouchableOpacity
              style={styles.updateButton}
              onPress={() =>
                navigation.navigate("UpdateStatut", {
                  idLivraison: livraisonId,
                  livraisonInitiale: livraison,
                })
              }
              activeOpacity={0.82}
            >
              <MaterialCommunityIcons
                name="pencil-outline"
                size={19}
                color="#FFFFFF"
              />

              <Text style={styles.updateButtonText}>{t.changeStatus}</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

export default LivreurLivraisonDetailScreen;