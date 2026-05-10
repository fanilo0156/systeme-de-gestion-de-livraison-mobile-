import {
  ActivityIndicator,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import {
  formaterDateSimple,
  obtenirNomCompletLivreur,
  obtenirPrioriteLabel,
} from "../../../utils/adminGestionLivreur.utils";

import styles from "../../../styles/adminGestionLivreur.styles";

function AdminAssignLivreurModal({
  livreur,
  livraisons,
  idLivraisonSelectionnee,
  setIdLivraisonSelectionnee,
  chargement,
  assignationEnCours,
  t,
  language,
  isDark,
  onAssigner,
  onClose,
}) {
  if (!livreur) return null;

  const disabled =
    assignationEnCours ||
    chargement ||
    !idLivraisonSelectionnee ||
    !livraisons.length;

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalCard, isDark ? styles.modalCardDark : null]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, isDark ? styles.modalTitleDark : null]}>
              {t.assignTitle}
            </Text>

            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <MaterialCommunityIcons name="close" size={24} color="#64748B" />
            </TouchableOpacity>
          </View>

          <Text style={[styles.assignHelp, isDark ? styles.assignHelpDark : null]}>
            {t.assignHelp} : {obtenirNomCompletLivreur(livreur, t)}
          </Text>

          {chargement ? (
            <View style={[styles.loadingCard, isDark ? styles.loadingCardDark : null]}>
              <ActivityIndicator size="large" color="#2563EB" />

              <Text
                style={[
                  styles.loadingText,
                  isDark ? styles.loadingTextDark : null,
                ]}
              >
                {t.loadingDeliveries}
              </Text>
            </View>
          ) : !livraisons.length ? (
            <View style={[styles.emptyCard, isDark ? styles.emptyCardDark : null]}>
              <MaterialCommunityIcons
                name="package-variant"
                size={42}
                color="#94A3B8"
              />

              <Text style={[styles.emptyText, isDark ? styles.emptyTextDark : null]}>
                {t.noUnassignedDelivery}
              </Text>
            </View>
          ) : (
            <ScrollView showsVerticalScrollIndicator={false}>
              {livraisons.map((livraison) => {
                const selected =
                  String(idLivraisonSelectionnee) === String(livraison.id);

                return (
                  <TouchableOpacity
                    key={String(livraison.id)}
                    activeOpacity={0.84}
                    style={[
                      styles.deliveryItem,
                      isDark ? styles.deliveryItemDark : null,
                      selected ? styles.deliveryItemSelected : null,
                    ]}
                    onPress={() => setIdLivraisonSelectionnee(livraison.id)}
                  >
                    <Text
                      style={[
                        styles.deliveryTitle,
                        isDark ? styles.deliveryTitleDark : null,
                      ]}
                    >
                      {livraison.nomLivraison || `${t.id} #${livraison.id}`}
                    </Text>

                    <Text
                      style={[
                        styles.deliveryMeta,
                        isDark ? styles.deliveryMetaDark : null,
                      ]}
                    >
                      {t.destination}: {livraison.destination || t.notProvided}
                    </Text>

                    <Text
                      style={[
                        styles.deliveryMeta,
                        isDark ? styles.deliveryMetaDark : null,
                      ]}
                    >
                      {t.plannedDate}:{" "}
                      {formaterDateSimple(livraison.datePrevueLivraison, language)}
                    </Text>

                    <Text
                      style={[
                        styles.deliveryMeta,
                        isDark ? styles.deliveryMetaDark : null,
                      ]}
                    >
                      {t.priority}:{" "}
                      {obtenirPrioriteLabel(livraison.priorite, t)} •{" "}
                      {t.vehicle}: {livraison.typeVehicule || t.notProvided}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          )}

          <View style={styles.modalActions}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelText}>{t.cancel}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.confirmButton,
                disabled ? styles.confirmButtonDisabled : null,
              ]}
              onPress={onAssigner}
              disabled={disabled}
            >
              {assignationEnCours ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <MaterialCommunityIcons
                  name="truck-check-outline"
                  size={20}
                  color="#FFFFFF"
                />
              )}

              <Text style={styles.confirmText}>
                {assignationEnCours ? t.assigning : t.assign}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default AdminAssignLivreurModal;