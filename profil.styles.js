import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: "#3B82F6",
    borderRadius: 28,
    padding: 24,
    marginBottom: 18,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 5,
  },

  heroCardDark: {
    backgroundColor: "#1E293B",
    shadowOpacity: 0,
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "900",
    marginBottom: 8,
  },

  heroText: {
    color: "#DBEAFE",
    fontSize: 14,
    lineHeight: 21,
    fontWeight: "600",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 16,
  },

  cardDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
  },

  cardTitle: {
    color: "#0F172A",
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 12,
  },

  cardTitleDark: {
    color: "#F8FAFC",
  },

  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 22,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  avatarText: {
    color: "#2563EB",
    fontSize: 24,
    fontWeight: "900",
  },

  name: {
    color: "#0F172A",
    fontSize: 19,
    fontWeight: "900",
  },

  nameDark: {
    color: "#F8FAFC",
  },

  infoText: {
    color: "#64748B",
    fontSize: 14,
    fontWeight: "700",
    marginTop: 3,
  },

  infoTextDark: {
    color: "#CBD5E1",
  },

  settingRow: {
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    paddingTop: 14,
    marginTop: 10,
  },

  settingRowDark: {
    borderTopColor: "#1E293B",
  },

  settingHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  settingTitle: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "900",
  },

  settingTitleDark: {
    color: "#F8FAFC",
  },

  settingDescription: {
    color: "#64748B",
    fontSize: 13,
    lineHeight: 19,
    marginTop: 5,
    fontWeight: "600",
  },

  settingDescriptionDark: {
    color: "#CBD5E1",
  },

  languageGrid: {
    flexDirection: "row",
    gap: 8,
    marginTop: 14,
  },

  languageButton: {
    flex: 1,
    minHeight: 44,
    borderRadius: 14,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    justifyContent: "center",
    alignItems: "center",
  },

  languageButtonDark: {
    backgroundColor: "#020617",
    borderColor: "#334155",
  },

  languageButtonActive: {
    backgroundColor: "#DBEAFE",
    borderColor: "#3B82F6",
  },

  languageText: {
    color: "#64748B",
    fontSize: 13,
    fontWeight: "900",
  },

  languageTextActive: {
    color: "#2563EB",
  },

  logoutButton: {
    minHeight: 52,
    borderRadius: 16,
    backgroundColor: "#EF4444",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
  },

  logoutText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
});

export default styles;