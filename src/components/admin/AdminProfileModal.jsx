import React from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { adminHeaderStyles as styles } from "../../styles/adminHeaderActions.styles";

const TEXTS = {
  fr: {
    profileTitle: "Profil administrateur",
    personalInfo: "Informations utilisateur",
    name: "Nom",
    firstName: "Prénom",
    email: "Email",
    phone: "Téléphone",
    role: "Rôle",
    unknown: "Non renseigné",
    settings: "Paramètres",
    language: "Langue",
    darkMode: "Mode sombre",
    logout: "Se déconnecter",
    close: "Fermer",
    admin: "Administrateur",
  },
  en: {
    profileTitle: "Admin profile",
    personalInfo: "User information",
    name: "Last name",
    firstName: "First name",
    email: "Email",
    phone: "Phone",
    role: "Role",
    unknown: "Not provided",
    settings: "Settings",
    language: "Language",
    darkMode: "Dark mode",
    logout: "Log out",
    close: "Close",
    admin: "Administrator",
  },
  mg: {
    profileTitle: "Profil admin",
    personalInfo: "Mombamomba ny utilisateur",
    name: "Anarana",
    firstName: "Fanampin’anarana",
    email: "Email",
    phone: "Finday",
    role: "Rôle",
    unknown: "Tsy mbola feno",
    settings: "Paramètre",
    language: "Fiteny",
    darkMode: "Mode sombre",
    logout: "Hivoaka",
    close: "Hikatona",
    admin: "Administrateur",
  },
};

const LANGUAGES = [
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
  { code: "mg", label: "MG" },
];

function getInitials(user) {
  const nom = String(user?.nom || "").trim();
  const prenom = String(user?.prenom || "").trim();
  const email = String(user?.email || "").trim();

  if (prenom) return prenom.charAt(0).toUpperCase();
  if (nom) return nom.charAt(0).toUpperCase();
  if (email) return email.charAt(0).toUpperCase();

  return "A";
}

function InfoRow({ icon, label, value }) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        <Ionicons name={icon} size={19} color="#2563EB" />
      </View>

      <View style={styles.infoTextBox}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value || "—"}</Text>
      </View>
    </View>
  );
}

export default function AdminProfileModal({
  visible,
  onClose,
  user,
  language = "fr",
  onChangeLanguage,
  darkMode,
  onToggleDarkMode,
  onLogout,
}) {
  const t = TEXTS[language] || TEXTS.fr;

  const nom = user?.nom || user?.lastName || "";
  const prenom = user?.prenom || user?.firstName || "";
  const email = user?.email || "";
  const telephone = user?.telephone || user?.phone || user?.tel || "";
  const role = user?.role || t.admin;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <Pressable style={styles.profileModal} onPress={() => {}}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{t.profileTitle}</Text>

            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Ionicons name="close" size={24} color="#64748B" />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.profileTop}>
              <View style={styles.avatarLarge}>
                <Text style={styles.avatarLargeText}>{getInitials(user)}</Text>
              </View>

              <Text style={styles.profileName}>
                {`${prenom} ${nom}`.trim() || t.unknown}
              </Text>

              <View style={styles.roleBadge}>
                <Ionicons name="shield-checkmark-outline" size={16} color="#2563EB" />
                <Text style={styles.roleBadgeText}>{role}</Text>
              </View>
            </View>

            <View style={styles.sectionBox}>
              <Text style={styles.sectionTitle}>{t.personalInfo}</Text>

              <InfoRow icon="person-outline" label={t.name} value={nom || t.unknown} />
              <InfoRow icon="person-circle-outline" label={t.firstName} value={prenom || t.unknown} />
              <InfoRow icon="mail-outline" label={t.email} value={email || t.unknown} />
              <InfoRow icon="call-outline" label={t.phone} value={telephone || t.unknown} />
              <InfoRow icon="shield-outline" label={t.role} value={role || t.admin} />
            </View>

            <View style={styles.sectionBox}>
              <Text style={styles.sectionTitle}>{t.settings}</Text>

              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <Ionicons name="language-outline" size={21} color="#2563EB" />
                  <Text style={styles.settingText}>{t.language}</Text>
                </View>

                <View style={styles.languageGroup}>
                  {LANGUAGES.map((item) => (
                    <TouchableOpacity
                      key={item.code}
                      activeOpacity={0.8}
                      style={[
                        styles.languageButton,
                        language === item.code && styles.languageButtonActive,
                      ]}
                      onPress={() => onChangeLanguage?.(item.code)}
                    >
                      <Text
                        style={[
                          styles.languageText,
                          language === item.code && styles.languageTextActive,
                        ]}
                      >
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.settingRow}>
                <View style={styles.settingLeft}>
                  <Ionicons
                    name={darkMode ? "moon" : "sunny-outline"}
                    size={21}
                    color="#2563EB"
                  />
                  <Text style={styles.settingText}>{t.darkMode}</Text>
                </View>

                <Switch value={darkMode} onValueChange={onToggleDarkMode} />
              </View>
            </View>

            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.logoutButton}
              onPress={onLogout}
            >
              <Ionicons name="log-out-outline" size={21} color="#FFFFFF" />
              <Text style={styles.logoutText}>{t.logout}</Text>
            </TouchableOpacity>
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}