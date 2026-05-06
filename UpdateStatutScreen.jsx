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

  const idLivraison = route?.params?.idLivraison;

  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const {
    livraison,
    nouveauStatut,
    setNouveauStatut,
    chargement,
    refreshing,
    updating,
    erreur,
    messageSucces,
    peutMettreAJour,
    actualiser,
    mettreAJourStatut,
  } = useUpdateStatut(idLivraison);

  useLayoutEffect(() => {
    navigation.setOptions({
      onRefresh: actualiser,
    });
  }, [navigation, actualiser]);

  const statusOptions = useMemo(
    () => [
      {
        value: "en_attente",
        title: t.waiting,
        description: t.waitingDescription,
        icon: "clock-time-four-outline",
        color: "#D97706",
        bg: "#FEF3C7",
      },
      {
        value: "en_cours",
        title: t.inProgress,
        description: t.inProgressDescription,
        icon: "truck-delivery-outline",
        color: "#2563EB",
        bg: "#DBEAFE",
      },
      {
        value: "livre",
        title: t.delivered,
        description: t.deliveredDescription,
        icon: "check-circle-outline",
        color: "#16A34A",
        bg: "#DCFCE7",
      },
    ],
    [t]
  );

  async function handleConfirmUpdate() {
    const result = await mettreAJourStatut();

    setShowConfirmModal(false);

    if (result.success) {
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
              {t.loading}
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
            refreshing={refreshing}
            onRefresh={actualiser}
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

        {messageSucces ? (
          <View style={[styles.messageBox, styles.successBox]}>
            <Text style={styles.successText}>{t.updateSuccess}</Text>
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
              {t.deliveryNotFound}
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

            <View>
              <Text
                style={[
                  styles.sectionTitle,
                  isDark ? styles.sectionTitleDark : null,
                ]}
              >
                {t.currentStatus}
              </Text>

              <Text
                style={[
                  styles.sectionDescription,
                  isDark ? styles.sectionDescriptionDark : null,
                ]}
              >
                {t.chooseNewStatus}
              </Text>
            </View>
          </View>

          {statusOptions.map((item) => (
            <OptionStatut
              key={item.value}
              value={item.value}
              selectedValue={nouveauStatut}
              title={item.title}
              description={item.description}
              icon={item.icon}
              color={item.color}
              bg={item.bg}
              isDark={isDark}
              onPress={setNouveauStatut}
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
              {t.cancelButton}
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
            {updating ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <MaterialCommunityIcons
                  name="check-circle-outline"
                  size={20}
                  color="#FFFFFF"
                />

                <Text style={styles.submitText}>{t.updateButton}</Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>

      <ConfirmModal
        visible={showConfirmModal}
        title={t.confirmTitle}
        message={t.confirmMessage}
        confirmText={t.confirm}
        cancelText={t.cancelButton}
        loading={updating}
        onCancel={() => setShowConfirmModal(false)}
        onConfirm={handleConfirmUpdate}
      />
    </View>
  );
}

export default UpdateStatutScreen;