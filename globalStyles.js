import { StyleSheet } from "react-native";

import COLORS from "./colors";
import { SPACING, RADIUS, LAYOUT } from "./spacing";
import { TYPOGRAPHY } from "./typography";
import SHADOWS from "./shadows";

const globalStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  screenDark: {
    backgroundColor: COLORS.backgroundDark,
  },

  screenContent: {
    paddingHorizontal: LAYOUT.screenPadding,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xxxl,
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: LAYOUT.cardPadding,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },

  cardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  title: {
    ...TYPOGRAPHY.screenTitle,
    color: COLORS.text,
  },

  titleDark: {
    color: COLORS.textDark,
  },

  sectionTitle: {
    ...TYPOGRAPHY.sectionTitle,
    color: COLORS.text,
  },

  sectionTitleDark: {
    color: COLORS.textDark,
  },

  bodyText: {
    ...TYPOGRAPHY.body,
    color: COLORS.muted,
  },

  bodyTextDark: {
    color: COLORS.mutedDark,
  },

  primaryButton: {
    minHeight: 52,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm,
  },

  primaryButtonText: {
    ...TYPOGRAPHY.button,
    color: COLORS.white,
  },

  outlineButton: {
    minHeight: 52,
    borderRadius: RADIUS.lg,
    borderWidth: 1.4,
    borderColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm,
  },

  outlineButtonDark: {
    borderColor: "#60A5FA",
  },

  outlineButtonText: {
    ...TYPOGRAPHY.button,
    color: COLORS.primary,
  },

  outlineButtonTextDark: {
    color: "#60A5FA",
  },

  input: {
    minHeight: 52,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.lg,
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "700",
  },

  inputDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    color: COLORS.textDark,
  },

  badge: {
    minHeight: 32,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.pill,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "900",
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  rowBetween: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  errorBox: {
    backgroundColor: COLORS.dangerSoft,
    borderColor: "#FECACA",
    borderWidth: 1,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
  },

  errorText: {
    color: COLORS.danger,
    fontSize: 13,
    fontWeight: "800",
    lineHeight: 19,
  },

  successBox: {
    backgroundColor: COLORS.successSoft,
    borderColor: "#BBF7D0",
    borderWidth: 1,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
  },

  successText: {
    color: COLORS.success,
    fontSize: 13,
    fontWeight: "800",
    lineHeight: 19,
  },
});

export default globalStyles;