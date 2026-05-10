import { FlatList, Modal, Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../../styles/adminCreateLivraison.styles";

function AdminSelectModal({
  visible,
  title,
  options = [],
  onClose,
  onSelect,
  isDark,
}) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalCard, isDark ? styles.modalCardDark : null]}>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, isDark ? styles.modalTitleDark : null]}>
              {title}
            </Text>

            <TouchableOpacity style={styles.modalClose} onPress={onClose}>
              <MaterialCommunityIcons name="close" size={24} color="#64748B" />
            </TouchableOpacity>
          </View>

          <FlatList
            data={options}
            keyExtractor={(item, index) => String(item.value || index)}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                activeOpacity={0.84}
                style={[styles.optionItem, isDark ? styles.optionItemDark : null]}
                onPress={() => onSelect?.(item)}
              >
                <Text style={[styles.optionText, isDark ? styles.optionTextDark : null]}>
                  {item.label}
                </Text>

                {item.subLabel ? (
                  <Text
                    style={[
                      styles.optionSubText,
                      isDark ? styles.optionSubTextDark : null,
                    ]}
                  >
                    {item.subLabel}
                  </Text>
                ) : null}
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </Modal>
  );
}

export default AdminSelectModal;