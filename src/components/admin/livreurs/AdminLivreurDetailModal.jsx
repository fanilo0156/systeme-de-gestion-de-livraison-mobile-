import { Modal, Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import {
  obtenirNomCompletLivreur,
  obtenirStatutLivreur,
} from "../../../utils/adminGestionLivreur.utils";

import styles from "../../../styles/adminGestionLivreur.styles";

function DetailRow({ label, value, isDark }) {
  return (
    <View style={[styles.detailRow, isDark ? styles.detailRowDark : null]}>
      <Text style={[styles.detailLabel, isDark ? styles.detailLabelDark : null]}>
        {label}
      </Text>

      <Text style={[styles.detailValue, isDark ? styles.detailValueDark : null]}>
        {value || "—"}
      </Text>
    </View>
  );
}

function AdminLivreurDetailModal({ livreur, t, isDark, onClose }) {
  if (!livreur) return null;

  const statut = obtenirStatutLivreur(livreur.disponible, t);

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalCard, isDark ? styles.modalCardDark : null]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, isDark ? styles.modalTitleDark : null]}>
              {t.detailsTitle}
            </Text>

            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <MaterialCommunityIcons name="close" size={24} color="#64748B" />
            </TouchableOpacity>
          </View>

          <DetailRow
            label={t.id}
            value={String(livreur.id || t.notProvided)}
            isDark={isDark}
          />

          <DetailRow
            label={t.fullName}
            value={obtenirNomCompletLivreur(livreur, t)}
            isDark={isDark}
          />

          <DetailRow
            label={t.email}
            value={livreur.email || t.noEmail}
            isDark={isDark}
          />

          <DetailRow
            label={t.role}
            value={livreur.role || t.livreur}
            isDark={isDark}
          />

          <DetailRow
            label={t.currentStatus}
            value={statut.label}
            isDark={isDark}
          />
        </View>
      </View>
    </Modal>
  );
}

export default AdminLivreurDetailModal;