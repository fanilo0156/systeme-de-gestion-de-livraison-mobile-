import React, { useMemo, useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import AdminNotificationModal from "./AdminNotificationModal";

import { adminHeaderStyles as styles } from "../../styles/adminHeaderActions.styles";

export default function AdminHeaderActions({
  onRefresh,
  refreshing = false,
  notifications = [],
}) {
  const navigation = useNavigation();
  const [notificationVisible, setNotificationVisible] = useState(false);

  const unreadCount = useMemo(() => {
    if (!Array.isArray(notifications)) return 0;
    return notifications.filter((item) => !item.read && !item.lu).length;
  }, [notifications]);

  function ouvrirProfilAdmin() {
    navigation.navigate("AdminProfile");
  }

  return (
    <>
      <View style={styles.fixedActions}>
        {typeof onRefresh === "function" && (
          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              styles.actionButton,
              refreshing ? styles.actionButtonDisabled : null,
            ]}
            onPress={onRefresh}
            disabled={refreshing}
          >
            <Ionicons
              name="refresh"
              size={25}
              color={refreshing ? "#94A3B8" : "#2563EB"}
            />
          </TouchableOpacity>
        )}

        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.actionButton}
          onPress={() => setNotificationVisible(true)}
        >
          <Ionicons name="notifications-outline" size={24} color="#2563EB" />

          {unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {unreadCount > 9 ? "9+" : unreadCount}
              </Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.profileButton}
          onPress={ouvrirProfilAdmin}
        >
          <Ionicons name="person-circle-outline" size={28} color="#2563EB" />
        </TouchableOpacity>
      </View>

      <AdminNotificationModal
        visible={notificationVisible}
        onClose={() => setNotificationVisible(false)}
        notifications={notifications}
      />
    </>
  );
}