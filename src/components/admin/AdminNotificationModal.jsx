import React from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { adminHeaderStyles as styles } from "../../styles/adminHeaderActions.styles";

const TEXTS = {
  fr: {
    title: "Notifications",
    emptyTitle: "Aucune notification",
    emptyText: "Les notifications backend seront affichées ici lorsqu’elles seront disponibles.",
    close: "Fermer",
  },
  en: {
    title: "Notifications",
    emptyTitle: "No notifications",
    emptyText: "Backend notifications will be displayed here when available.",
    close: "Close",
  },
  mg: {
    title: "Fampandrenesana",
    emptyTitle: "Tsy misy fampandrenesana",
    emptyText: "Hiseho eto ny notification avy amin’ny backend rehefa ampidirina.",
    close: "Hikatona",
  },
};

export default function AdminNotificationModal({
  visible,
  onClose,
  notifications = [],
  language = "fr",
}) {
  const t = TEXTS[language] || TEXTS.fr;
  const hasNotifications = Array.isArray(notifications) && notifications.length > 0;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <Pressable style={styles.notificationModal} onPress={() => {}}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{t.title}</Text>

            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Ionicons name="close" size={24} color="#64748B" />
            </TouchableOpacity>
          </View>

          {!hasNotifications ? (
            <View style={styles.emptyNotification}>
              <View style={styles.emptyNotificationIcon}>
                <Ionicons name="notifications-off-outline" size={34} color="#2563EB" />
              </View>

              <Text style={styles.emptyNotificationTitle}>{t.emptyTitle}</Text>
              <Text style={styles.emptyNotificationText}>{t.emptyText}</Text>
            </View>
          ) : (
            <ScrollView showsVerticalScrollIndicator={false}>
              {notifications.map((item, index) => (
                <View key={item.id || index} style={styles.notificationItem}>
                  <View style={styles.notificationIcon}>
                    <Ionicons
                      name={item.icon || "notifications-outline"}
                      size={20}
                      color="#2563EB"
                    />
                  </View>

                  <View style={styles.notificationContent}>
                    <Text style={styles.notificationTitle}>
                      {item.title || item.titre || "Notification"}
                    </Text>

                    <Text style={styles.notificationMessage}>
                      {item.message || item.description || ""}
                    </Text>

                    {!!(item.time || item.date) && (
                      <Text style={styles.notificationTime}>
                        {item.time || item.date}
                      </Text>
                    )}
                  </View>
                </View>
              ))}
            </ScrollView>
          )}
        </Pressable>
      </Pressable>
    </Modal>
  );
}