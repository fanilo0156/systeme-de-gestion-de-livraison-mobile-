import { ActivityIndicator, Text, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../../styles/adminCreateLivraison.styles";

function AdminCreateSubmitButton({ envoi, onPress, t }) {
  return (
    <TouchableOpacity
      activeOpacity={0.86}
      style={[styles.submitButton, envoi ? styles.submitButtonDisabled : null]}
      onPress={onPress}
      disabled={envoi}
    >
      {envoi ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <MaterialCommunityIcons
          name="content-save-check-outline"
          size={22}
          color="#FFFFFF"
        />
      )}

      <Text style={styles.submitText}>
        {envoi ? t.submitting : t.submit}
      </Text>
    </TouchableOpacity>
  );
}

export default AdminCreateSubmitButton;