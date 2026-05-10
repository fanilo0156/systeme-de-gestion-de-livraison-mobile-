import { Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useTheme } from "../../hooks/useTheme";
import { useLivreurGlobalNotifications } from "../../hooks/useLivreurGlobalNotifications";

import LivreurGlobalNotificationModal from "./LivreurGlobalNotificationModal";

import styles from "../../styles/livreurGlobalNotification.styles";

function LivreurGlobalNotification({ onOpenMesLivraisons }) {
  const { isDark } = useTheme();

  const {
    visible,
    notifications,
    unreadCount,
    ouvrirNotifications,
    fermerNotifications,
    viderNotifications,
  } = useLivreurGlobalNotifications();

  function handlePressNotificationItem() {
    fermerNotifications();
    onOpenMesLivraisons?.();
  }

  return (
    <>
      <View pointerEvents="box-none" style={styles.fixedWrapper}>
        <TouchableOpacity
          activeOpacity={0.82}
          style={[
            styles.notificationButton,
            isDark ? styles.notificationButtonDark : null,
          ]}
          onPress={ouvrirNotifications}
        >
          <MaterialCommunityIcons
            name="bell-outline"
            size={27}
            color="#2563EB"
          />

          {unreadCount > 0 ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {unreadCount > 9 ? "9+" : unreadCount}
              </Text>
            </View>
          ) : null}
        </TouchableOpacity>
      </View>

      <LivreurGlobalNotificationModal
        visible={visible}
        notifications={notifications}
        onClose={fermerNotifications}
        onClear={viderNotifications}
        onPressNotification={handlePressNotificationItem}
        isDark={isDark}
      />
    </>
  );
}

export default LivreurGlobalNotification;