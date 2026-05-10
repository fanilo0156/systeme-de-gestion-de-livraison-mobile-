import { StyleSheet } from "react-native";

import COLORS from "./colors";
import { SPACING, RADIUS, LAYOUT } from "./spacing";
import { FONT_SIZE, FONT_WEIGHT, LINE_HEIGHT } from "./typography";
import SHADOWS from "./shadows";

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.xxl,
    padding: SPACING.xxl,
    marginBottom: SPACING.lg + 2,
    shadowColor: COLORS.primaryLight,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 5,
  },

  heroCardDark: {
    backgroundColor: COLORS.borderDark,
    shadowOpacity: 0,
  },

  heroTitle: {
    color: COLORS.white,
    fontSize: 26,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: 8,
  },

  heroText: {
    color: COLORS.primarySoft,
    fontSize: 14,
    lineHeight: 21,
    fontWeight: FONT_WEIGHT.medium,
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl + 2,
    padding: SPACING.lg + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
  },

  cardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
  },

  cardTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.md,
  },

  cardTitleDark: {
    color: COLORS.textDark,
  },

  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.md + 2,
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.primarySoft,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  avatarText: {
    color: COLORS.primary,
    fontSize: 24,
    fontWeight: FONT_WEIGHT.black,
  },

  name: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: FONT_WEIGHT.black,
  },

  nameDark: {
    color: COLORS.textDark,
  },

  infoText: {
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: FONT_WEIGHT.bold,
    marginTop: 3,
  },

  infoTextDark: {
    color: COLORS.mutedDark,
  },

  settingRow: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 14,
    marginTop: 10,
  },

  settingRowDark: {
    borderTopColor: COLORS.borderDark,
  },

  settingHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  settingTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: FONT_WEIGHT.black,
  },

  settingTitleDark: {
    color: COLORS.textDark,
  },

  settingDescription: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 5,
    fontWeight: FONT_WEIGHT.medium,
  },

  settingDescriptionDark: {
    color: COLORS.mutedDark,
  },

  languageGrid: {
    flexDirection: "row",
    gap: SPACING.sm,
    marginTop: SPACING.md + 2,
  },

  languageButton: {
    flex: 1,
    minHeight: 44,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.mutedDark,
    justifyContent: "center",
    alignItems: "center",
  },

  languageButtonDark: {
    backgroundColor: COLORS.backgroundDark,
    borderColor: "#334155",
  },

  languageButtonActive: {
    backgroundColor: COLORS.primarySoft,
    borderColor: COLORS.primaryLight,
  },

  languageText: {
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: FONT_WEIGHT.black,
  },

  languageTextActive: {
    color: COLORS.primary,
  },

  logoutButton: {
    minHeight: 52,
    borderRadius: RADIUS.md + 2,
    backgroundColor: COLORS.danger,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm,
    marginTop: 8,
  },

  logoutText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.black,
  },
});

export default styles;