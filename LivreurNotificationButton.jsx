import { Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import styles from "../../styles/livreurNotification.styles";

function LivreurNotificationButton({
  unreadCount,
  onPress,
  isDark,
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.82}
      style={[
        styles.notificationButton,
        isDark ? styles.notificationButtonDark : null,
      ]}
      onPress={onPress}
    >
      <MaterialCommunityIcons
        name="bell-outline"
        size={27}
        color="#2563EB"
      />

      {unreadCount > 0 ? (
        <View style={styles.notificationBadge}>
          <Text style={styles.notificationBadgeText}>
            {unreadCount > 9 ? "9+" : unreadCount}
          </Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );
}

export default LivreurNotificationButton;