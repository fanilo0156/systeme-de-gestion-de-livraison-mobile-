import { useLayoutEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import ConfirmModal from "../../components/common/ConfirmModal";
import CarteResumeUpdateStatut from "../../components/livraison/CarteResumeUpdateStatut";
import OptionStatut from "../../components/livraison/OptionStatut";

import { useTheme } from "../../hooks/useTheme";
import { useLanguage } from "../../hooks/useLanguage";
import { useUpdateStatut } from "../../hooks/useUpdateStatut";

import updateStatutTranslations from "../../i18n/updateStatut.translations";
import styles from "../../styles/updateStatut.styles";

function UpdateStatutScreen({ navigation, route }) {
  const { isDark } = useTheme();
  const { language } = useLanguage();

  const t = updateStatutTranslations[language] || updateStatutTranslations.fr;

  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const {
    idLivraison,
    livraison,
    statutSelectionne,
    note,

    chargement,
    envoi,
    erreur,
    succes,

    statusOptions,

    setStatutSelectionne,
    setNote,

    chargerLivraison,
    mettreAJourStatut,
  } = useUpdateStatut(route, t);

  useLayoutEffect(() => {
    navigation.setOptions({
      onRefresh: chargerLivraison,
    });
  }, [navigation, chargerLivraison]);

  const optionsStatut = useMemo(() => {
    if (Array.isArray(statusOptions) && statusOptions.length > 0) {
      return statusOptions.map((item) => ({
        value: item.value,
        title: item.title || item.label,
        description: item.description,
        icon: item.icon,
        color: item.color,
        bg: item.bg,
      }));
    }

    return [
      {
        value: "en_attente",
        title: t.waiting || "En attente",
        description:
          t.waitingDescription || "La livraison est en attente.",
        icon: "clock-time-four-outline",
        color: "#D97706",
        bg: "#FEF3C7",
      },
      {
        value: "en_cours",
        title: t.inProgress || "En cours",
        description:
          t.inProgressDescription || "La livraison est en cours.",
        icon: "truck-delivery-outline",
        color: "#2563EB",
        bg: "#DBEAFE",
      },
      {
        value: "livre",
        title: t.delivered || "Livré",
        description:
          t.deliveredDescription || "La livraison est terminée.",
        icon: "check-circle-outline",
        color: "#16A34A",
        bg: "#DCFCE7",
      },
    ];
  }, [statusOptions, t]);

  const peutMettreAJour =
    Boolean(idLivraison) &&
    Boolean(livraison) &&
    Boolean(statutSelectionne) &&
    !envoi;

  function handleSelectStatut(value) {
    setStatutSelectionne(value);
  }

  async function handleConfirmUpdate() {
    const success = await mettreAJourStatut();

    setShowConfirmModal(false);

    if (success) {
      setTimeout(() => {
        navigation.goBack();
      }, 700);
    }
  }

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
              {t.loading || "Chargement..."}
            </Text>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.page, isDark ? styles.pageDark : null]}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={chargement}
            onRefresh={chargerLivraison}
            tintColor="#3B82F6"
            colors={["#3B82F6"]}
          />
        }
      >
        {erreur ? (
          <View style={[styles.messageBox, styles.errorBox]}>
            <Text style={styles.errorText}>{erreur}</Text>
          </View>
        ) : null}

        {succes ? (
          <View style={[styles.messageBox, styles.successBox]}>
            <Text style={styles.successText}>
              {succes || t.updateSuccess}
            </Text>
          </View>
        ) : null}

        {livraison ? (
          <CarteResumeUpdateStatut
            livraison={livraison}
            isDark={isDark}
            t={t}
          />
        ) : (
          <View
            style={[styles.summaryCard, isDark ? styles.summaryCardDark : null]}
          >
            <Text
              style={[
                styles.summaryTitle,
                isDark ? styles.summaryTitleDark : null,
              ]}
            >
              {t.deliveryNotFound || "Livraison introuvable"}
            </Text>
          </View>
        )}

        <View
          style={[styles.sectionCard, isDark ? styles.sectionCardDark : null]}
        >
          <View style={styles.sectionHeader}>
            <View style={styles.sectionIconBox}>
              <MaterialCommunityIcons
                name="pulse"
                size={27}
                color="#3B82F6"
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text
                style={[
                  styles.sectionTitle,
                  isDark ? styles.sectionTitleDark : null,
                ]}
              >
                {t.currentStatus || "Statut actuel"}
              </Text>

              <Text
                style={[
                  styles.sectionDescription,
                  isDark ? styles.sectionDescriptionDark : null,
                ]}
              >
                {t.chooseNewStatus || "Choisissez un nouveau statut."}
              </Text>
            </View>
          </View>

          {optionsStatut.map((item) => (
            <OptionStatut
              key={item.value}
              value={item.value}
              selectedValue={statutSelectionne}
              title={item.title}
              description={item.description}
              icon={item.icon}
              color={item.color}
              bg={item.bg}
              isDark={isDark}
              onPress={handleSelectStatut}
            />
          ))}
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[
              styles.cancelButton,
              isDark ? styles.cancelButtonDark : null,
            ]}
            onPress={() => navigation.goBack()}
            activeOpacity={0.82}
          >
            <Text
              style={[styles.cancelText, isDark ? styles.cancelTextDark : null]}
            >
              {t.cancelButton || "Annuler"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.submitButton,
              !peutMettreAJour ? styles.submitButtonDisabled : null,
            ]}
            disabled={!peutMettreAJour}
            onPress={() => setShowConfirmModal(true)}
            activeOpacity={0.82}
          >
            {envoi ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <MaterialCommunityIcons
                  name="check-circle-outline"
                  size={20}
                  color="#FFFFFF"
                />

                <Text style={styles.submitText}>
                  {t.updateButton || "Mettre à jour"}
                </Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>

      <ConfirmModal
        visible={showConfirmModal}
        title={t.confirmTitle || "Confirmation"}
        message={
          t.confirmMessage ||
          "Voulez-vous vraiment mettre à jour le statut de cette livraison ?"
        }
        confirmText={t.confirm || "Confirmer"}
        cancelText={t.cancelButton || "Annuler"}
        loading={envoi}
        onCancel={() => setShowConfirmModal(false)}
        onConfirm={handleConfirmUpdate}
      />
    </View>
  );
}

export default UpdateStatutScreen;