import {
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/appHeader.styles";

function LivreurGlobalNotificationModal({
  visible,
  notifications,
  onClose,
  onClear,
  onPressNotification,
  isDark,
}) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.notificationModalOverlay}>
        <View
          style={[
            styles.notificationModalCard,
            isDark ? styles.notificationModalCardDark : null,
          ]}
        >
          <View style={styles.notificationModalHeader}>
            <View style={styles.notificationModalTitleBox}>
              <Text
                style={[
                  styles.notificationModalTitle,
                  isDark ? styles.notificationModalTitleDark : null,
                ]}
              >
                Notifications
              </Text>

              <Text
                style={[
                  styles.notificationModalSubtitle,
                  isDark ? styles.notificationModalSubtitleDark : null,
                ]}
              >
                Livraisons vaovao voatendry
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.82}
              style={[
                styles.notificationCloseButton,
                isDark ? styles.notificationCloseButtonDark : null,
              ]}
              onPress={onClose}
            >
              <MaterialCommunityIcons name="close" size={23} color="#64748B" />
            </TouchableOpacity>
          </View>

          {!notifications.length ? (
            <View style={styles.notificationEmptyBox}>
              <MaterialCommunityIcons
                name="bell-off-outline"
                size={42}
                color="#94A3B8"
              />

              <Text
                style={[
                  styles.notificationEmptyTitle,
                  isDark ? styles.notificationEmptyTitleDark : null,
                ]}
              >
                Tsy misy notification
              </Text>

              <Text
                style={[
                  styles.notificationEmptyText,
                  isDark ? styles.notificationEmptyTextDark : null,
                ]}
              >
                Hiseho eto ny livraison vaovao raha vao voatendry aminao.
              </Text>
            </View>
          ) : (
            <ScrollView showsVerticalScrollIndicator={false}>
              {notifications.map((item) => (
                <TouchableOpacity
                  key={String(item.id)}
                  activeOpacity={0.84}
                  style={[
                    styles.notificationItem,
                    isDark ? styles.notificationItemDark : null,
                  ]}
                  onPress={() => onPressNotification?.(item)}
                >
                  <View style={styles.notificationItemIconBox}>
                    <MaterialCommunityIcons
                      name="truck-delivery-outline"
                      size={24}
                      color="#2563EB"
                    />
                  </View>

                  <View style={styles.notificationItemContent}>
                    <Text
                      style={[
                        styles.notificationItemTitle,
                        isDark ? styles.notificationItemTitleDark : null,
                      ]}
                      numberOfLines={1}
                    >
                      {item.title}
                    </Text>

                    <Text
                      style={[
                        styles.notificationItemText,
                        isDark ? styles.notificationItemTextDark : null,
                      ]}
                      numberOfLines={2}
                    >
                      {item.destination
                        ? `Livraison vaovao • ${item.destination}`
                        : "Livraison vaovao"}
                    </Text>
                  </View>

                  <MaterialCommunityIcons
                    name="chevron-right"
                    size={24}
                    color={isDark ? "#CBD5E1" : "#64748B"}
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          {notifications.length ? (
            <TouchableOpacity
              activeOpacity={0.84}
              style={styles.notificationClearButton}
              onPress={onClear}
            >
              <Text style={styles.notificationClearButtonText}>
                Hamafa notifications
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </Modal>
  );
}

export default LivreurGlobalNotificationModal;