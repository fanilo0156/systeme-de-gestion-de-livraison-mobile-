import { Platform, StatusBar, StyleSheet } from "react-native";

import COLORS from "./colors";
import { SPACING, RADIUS, LAYOUT } from "./spacing";
import { FONT_SIZE, FONT_WEIGHT, LINE_HEIGHT } from "./typography";
import SHADOWS from "./shadows";

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  pageDark: {
    backgroundColor: COLORS.backgroundDark,
  },

  scrollContent: {
    paddingTop:
      Platform.OS === "android" ? (StatusBar.currentHeight || 0) + 12 : 18,
    paddingHorizontal: LAYOUT.screenPadding,
    paddingBottom: LAYOUT.bottomTabsHeight + SPACING.xxxl,
  },

  topBar: {
    marginBottom: SPACING.lg,
  },

  backButton: {
    minHeight: 44,
    alignSelf: "flex-start",
    borderRadius: RADIUS.lg - 2,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    ...SHADOWS.sm,
  },

  backButtonDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  backText: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.black,
  },

  header: {
    marginBottom: SPACING.xl,
  },

  eyebrow: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.extraBold,
    marginBottom: SPACING.xs,
  },

  eyebrowDark: {
    color: COLORS.mutedDark,
  },

  title: {
    color: COLORS.text,
    fontSize: FONT_SIZE.hero + 6,
    lineHeight: LINE_HEIGHT.title + 8,
    fontWeight: FONT_WEIGHT.black,
    letterSpacing: -0.8,
  },

  titleDark: {
    color: COLORS.textDark,
  },

  heroCard: {
    minHeight: 150,
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.xxl,
    padding: SPACING.xl,
    marginBottom: SPACING.lg,
    overflow: "hidden",
    justifyContent: "center",
    ...SHADOWS.primary,
  },

  heroCardDark: {
    backgroundColor: "#1E293B",
    ...SHADOWS.none,
  },

  heroTitle: {
    color: COLORS.white,
    fontSize: FONT_SIZE.hero + 2,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.sm,
  },

  heroText: {
    color: COLORS.primarySoft,
    fontSize: FONT_SIZE.md + 1,
    fontWeight: FONT_WEIGHT.extraBold,
    lineHeight: LINE_HEIGHT.md + 2,
    maxWidth: "78%",
  },

  heroIcon: {
    position: "absolute",
    right: SPACING.lg,
    bottom: SPACING.lg,
    opacity: 0.22,
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 2,
    padding: SPACING.lg + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
    ...SHADOWS.sm,
  },

  cardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  cardTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.lg,
  },

  cardTitleDark: {
    color: COLORS.textDark,
  },

  profileRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 76,
    height: 76,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.primarySoft,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.lg,
  },

  avatarText: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.hero + 4,
    fontWeight: FONT_WEIGHT.black,
  },

  profileInfo: {
    flex: 1,
    minWidth: 0,
  },

  name: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl + 1,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.sm,
  },

  nameDark: {
    color: COLORS.textDark,
  },

  infoLine: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: SPACING.xs + 1,
    gap: SPACING.sm,
  },

  infoText: {
    flex: 1,
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    lineHeight: LINE_HEIGHT.md,
  },

  infoTextDark: {
    color: COLORS.mutedDark,
  },

  settingRow: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.lg,
    marginTop: SPACING.md,
  },

  settingRowDark: {
    borderTopColor: COLORS.borderDark,
  },

  settingTextBox: {
    flex: 1,
    paddingRight: SPACING.md,
  },

  settingTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.black,
  },

  settingTitleDark: {
    color: COLORS.textDark,
  },

  settingDescription: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: LINE_HEIGHT.md,
    marginTop: SPACING.xs,
    fontWeight: FONT_WEIGHT.bold,
  },

  settingDescriptionDark: {
    color: COLORS.mutedDark,
  },

  languageGrid: {
    marginTop: SPACING.lg,
    gap: SPACING.md,
  },

  languageButton: {
    minHeight: 58,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    paddingHorizontal: SPACING.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  languageButtonDark: {
    backgroundColor: COLORS.backgroundDark,
    borderColor: "#334155",
  },

  languageButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  languageLabel: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md + 1,
    fontWeight: FONT_WEIGHT.black,
  },

  languageLabelDark: {
    color: COLORS.textDark,
  },

  languageLabelActive: {
    color: COLORS.white,
  },

  languageText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.bold,
  },

  languageTextDark: {
    color: COLORS.mutedDark,
  },

  languageTextActive: {
    color: COLORS.white,
  },

  logoutButton: {
    minHeight: 58,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.danger,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm,
    marginTop: SPACING.sm,
    ...SHADOWS.md,
  },

  logoutText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.black,
  },
});

export default styles;