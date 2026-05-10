import {
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/livreurNotification.styles";

function LivreurNotificationModal({
  visible,
  notifications,
  onClose,
  onPressNotification,
  onClear,
  t,
  isDark,
}) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={[styles.modalCard, isDark ? styles.modalCardDark : null]}>
          <View style={styles.modalHeader}>
            <View>
              <Text style={[styles.modalTitle, isDark ? styles.modalTitleDark : null]}>
                {t?.notificationsTitle || "Notifications"}
              </Text>

              <Text style={[styles.modalSubtitle, isDark ? styles.modalSubtitleDark : null]}>
                {t?.notificationsSubtitle || "Nouvelles livraisons assignées"}
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.82}
              style={[styles.closeButton, isDark ? styles.closeButtonDark : null]}
              onPress={onClose}
            >
              <MaterialCommunityIcons name="close" size={23} color="#64748B" />
            </TouchableOpacity>
          </View>

          {!notifications.length ? (
            <View style={styles.emptyBox}>
              <MaterialCommunityIcons
                name="bell-off-outline"
                size={42}
                color="#94A3B8"
              />

              <Text style={[styles.emptyTitle, isDark ? styles.emptyTitleDark : null]}>
                {t?.noNotification || "Aucune notification"}
              </Text>

              <Text style={[styles.emptyText, isDark ? styles.emptyTextDark : null]}>
                {t?.noNotificationText ||
                  "Les nouvelles livraisons assignées apparaîtront ici."}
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
                  <View style={styles.itemIconBox}>
                    <MaterialCommunityIcons
                      name="truck-delivery-outline"
                      size={24}
                      color="#2563EB"
                    />
                  </View>

                  <View style={styles.itemContent}>
                    <Text
                      style={[styles.itemTitle, isDark ? styles.itemTitleDark : null]}
                      numberOfLines={1}
                    >
                      {item.title}
                    </Text>

                    <Text
                      style={[styles.itemText, isDark ? styles.itemTextDark : null]}
                      numberOfLines={2}
                    >
                      {item.destination
                        ? `${t?.newDelivery || "Nouvelle livraison"} • ${item.destination}`
                        : t?.newDelivery || "Nouvelle livraison"}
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
              style={styles.clearButton}
              onPress={onClear}
            >
              <Text style={styles.clearButtonText}>
                {t?.clearNotifications || "Vider les notifications"}
              </Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </Modal>
  );
}

export default LivreurNotificationModal;