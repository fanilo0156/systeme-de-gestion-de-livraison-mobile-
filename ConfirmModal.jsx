import { ActivityIndicator, Modal, Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useTheme } from "../../hooks/useTheme";
import styles from "../../styles/confirmModal.styles";

function ConfirmModal({
  visible,
  title,
  message,
  confirmText,
  cancelText,
  loading = false,
  onConfirm,
  onCancel,
}) {
  const { isDark } = useTheme();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={[styles.modal, isDark ? styles.modalDark : null]}>
          <View style={[styles.iconBox, isDark ? styles.iconBoxDark : null]}>
            <MaterialCommunityIcons
              name="check-circle-outline"
              size={38}
              color={isDark ? "#93C5FD" : "#3B82F6"}
            />
          </View>

          <Text style={[styles.title, isDark ? styles.titleDark : null]}>
            {title}
          </Text>

          <Text style={[styles.message, isDark ? styles.messageDark : null]}>
            {message}
          </Text>

          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.cancelButton, isDark ? styles.cancelButtonDark : null]}
              onPress={onCancel}
              disabled={loading}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.cancelText,
                  isDark ? styles.cancelTextDark : null,
                ]}
              >
                {cancelText}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.confirmButton,
                loading ? styles.confirmButtonDisabled : null,
              ]}
              onPress={onConfirm}
              disabled={loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.confirmText}>{confirmText}</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default ConfirmModal;