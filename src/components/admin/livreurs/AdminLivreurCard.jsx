import { Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import {
  obtenirNomCompletLivreur,
  obtenirStatutLivreur,
} from "../../../utils/adminGestionLivreur.utils";

import styles from "../../../styles/adminGestionLivreur.styles";

function AdminLivreurCard({ livreur, t, isDark, onVoir, onAssigner }) {
  const statut = obtenirStatutLivreur(livreur.disponible, t);
  const assignDisabled = livreur.disponible !== true;

  return (
    <View style={[styles.card, isDark ? styles.cardDark : null]}>
      <View style={styles.cardHeader}>
        <View style={styles.avatarMini}>
          <Text style={styles.avatarMiniText}>
            {String(livreur.prenom || livreur.nom || "L")
              .charAt(0)
              .toUpperCase()}
          </Text>
        </View>

        <View style={styles.cardMainInfo}>
          <Text
            style={[styles.cardName, isDark ? styles.cardNameDark : null]}
            numberOfLines={1}
          >
            {obtenirNomCompletLivreur(livreur, t)}
          </Text>

          <Text
            style={[styles.cardEmail, isDark ? styles.cardEmailDark : null]}
            numberOfLines={1}
          >
            {livreur.email || t.noEmail}
          </Text>
        </View>
      </View>

      <View style={[styles.statusBadge, { backgroundColor: statut.bg }]}>
        <MaterialCommunityIcons
          name={statut.icon}
          size={16}
          color={statut.color}
          style={styles.statusIcon}
        />

        <Text style={[styles.statusText, { color: statut.color }]}>
          {statut.label}
        </Text>
      </View>

      <View style={styles.cardActions}>
        <TouchableOpacity
          activeOpacity={0.75}
          style={[styles.actionButton, styles.viewButton]}
          onPress={() => onVoir(livreur)}
        >
          <MaterialCommunityIcons name="eye-outline" size={18} color="#2563EB" />
          <Text style={styles.viewButtonText}>{t.view}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.75}
          style={[
            styles.actionButton,
            styles.assignButton,
            assignDisabled ? styles.assignButtonDisabled : null,
          ]}
          disabled={assignDisabled}
          onPress={() => onAssigner(livreur)}
        >
          <MaterialCommunityIcons
            name="truck-plus-outline"
            size={18}
            color={assignDisabled ? "#94A3B8" : "#059669"}
          />

          <Text
            style={[
              styles.assignButtonText,
              assignDisabled ? styles.assignButtonTextDisabled : null,
            ]}
          >
            {t.assign}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default AdminLivreurCard;