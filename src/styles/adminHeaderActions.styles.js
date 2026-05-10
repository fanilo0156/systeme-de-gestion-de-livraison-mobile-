import { StyleSheet } from "react-native";

import COLORS from "./colors";
import { SPACING, RADIUS, LAYOUT } from "./spacing";
import { FONT_SIZE, FONT_WEIGHT, LINE_HEIGHT } from "./typography";
import SHADOWS from "./shadows";

export const adminHeaderStyles = StyleSheet.create({
  fixedActions: {
    position: "absolute",
    top: 54,
    right: 20,
    zIndex: 50,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm + 2,
  },

  actionButton: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.card,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },

  actionButtonDisabled: {
    opacity: 0.65,
  },

  profileButton: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.card,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },

  badge: {
    position: "absolute",
    top: 8,
    right: 8,
    minWidth: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: COLORS.danger,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },

  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: FONT_WEIGHT.black,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.42)",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: LAYOUT.screenPadding,
  },

  profileModal: {
    width: "100%",
    maxHeight: "86%",
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.card,
    padding: SPACING.xl,
  },

  notificationModal: {
    width: "100%",
    maxHeight: "75%",
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.card,
    padding: SPACING.xl,
  },

  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: SPACING.lg + 2,
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: FONT_WEIGHT.black,
    color: COLORS.text,
  },

  closeButton: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.md + 2,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F1F5F9",
  },

  profileTop: {
    alignItems: "center",
    marginBottom: SPACING.xl,
  },

  avatarLarge: {
    width: 82,
    height: 82,
    borderRadius: 30,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.md,
  },

  avatarLargeText: {
    fontSize: 34,
    fontWeight: FONT_WEIGHT.black,
    color: COLORS.primary,
  },

  profileName: {
    fontSize: 22,
    fontWeight: FONT_WEIGHT.black,
    color: COLORS.text,
    textAlign: "center",
  },

  roleBadge: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs + 2,
    backgroundColor: COLORS.infoSoft,
    paddingHorizontal: SPACING.md + 2,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
  },

  roleBadgeText: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.extraBold,
  },

  sectionBox: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    marginBottom: SPACING.md + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: FONT_WEIGHT.black,
    color: COLORS.text,
    marginBottom: SPACING.md,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },

  infoIcon: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  infoTextBox: {
    flex: 1,
  },

  infoLabel: {
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: FONT_WEIGHT.bold,
  },

  infoValue: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.extraBold,
    marginTop: 2,
  },

  settingRow: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.md,
  },

  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm + 2,
    flex: 1,
  },

  settingText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.extraBold,
  },

  languageGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs + 2,
  },

  languageButton: {
    minWidth: 42,
    height: 36,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.card,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.mutedDark,
  },

  languageButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  languageText: {
    color: COLORS.muted,
    fontWeight: FONT_WEIGHT.black,
    fontSize: 13,
  },

  languageTextActive: {
    color: COLORS.white,
  },

  logoutButton: {
    height: 54,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.danger,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm + 2,
    marginTop: 4,
    marginBottom: 4,
  },

  logoutText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: FONT_WEIGHT.black,
  },

  emptyNotification: {
    alignItems: "center",
    paddingVertical: 34,
  },

  emptyNotificationIcon: {
    width: 76,
    height: 76,
    borderRadius: RADIUS.xxl,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.md + 2,
  },

  emptyNotificationTitle: {
    fontSize: 19,
    fontWeight: FONT_WEIGHT.black,
    color: COLORS.text,
    marginBottom: 6,
  },

  emptyNotificationText: {
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: FONT_WEIGHT.medium,
    textAlign: "center",
    lineHeight: 21,
  },

  notificationItem: {
    flexDirection: "row",
    gap: SPACING.md,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  notificationIcon: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.md + 2,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },

  notificationContent: {
    flex: 1,
  },

  notificationTitle: {
    fontSize: 15,
    fontWeight: FONT_WEIGHT.black,
    color: COLORS.text,
  },

  notificationMessage: {
    marginTop: 4,
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: FONT_WEIGHT.medium,
    lineHeight: 19,
  },

  notificationTime: {
    marginTop: 6,
    color: COLORS.mutedDark,
    fontSize: 12,
    fontWeight: FONT_WEIGHT.bold,
  },
});