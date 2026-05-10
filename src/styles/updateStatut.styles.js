import { StyleSheet } from "react-native";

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

  content: {
    paddingHorizontal: LAYOUT.screenPadding,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xxxl,
  },

  loadingBox: {
    marginTop: SPACING.xxxl,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 4,
    padding: SPACING.xxxl - 4,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },

  loadingBoxDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  loadingText: {
    marginTop: SPACING.md,
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
  },

  loadingTextDark: {
    color: COLORS.mutedDark,
  },

  messageBox: {
    borderRadius: RADIUS.lg,
    padding: SPACING.lg - 2,
    marginBottom: SPACING.md,
    borderWidth: 1,
  },

  errorBox: {
    backgroundColor: COLORS.dangerSoft,
    borderColor: "#FECACA",
  },

  successBox: {
    backgroundColor: COLORS.successSoft,
    borderColor: "#BBF7D0",
  },

  errorText: {
    color: COLORS.danger,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.extraBold,
    lineHeight: LINE_HEIGHT.sm + 1,
  },

  successText: {
    color: COLORS.success,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.extraBold,
    lineHeight: LINE_HEIGHT.sm + 1,
  },

  summaryCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 4,
    padding: SPACING.lg + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
    ...SHADOWS.sm,
  },

  summaryCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  summaryTop: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  summaryIconBox: {
    width: 70,
    height: 70,
    borderRadius: RADIUS.xl - 2,
    backgroundColor: COLORS.primarySoft,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.lg - 2,
  },

  summaryTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl + 1,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.sm,
  },

  summaryTitleDark: {
    color: COLORS.textDark,
  },

  infoLine: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.sm - 1,
  },

  infoText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    marginLeft: SPACING.sm,
  },

  infoTextDark: {
    color: COLORS.mutedDark,
  },

  badgeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.sm,
    marginTop: SPACING.lg - 2,
  },

  badge: {
    minHeight: 34,
    paddingHorizontal: SPACING.md - 2,
    borderRadius: RADIUS.md - 3,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  badgeText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.black,
  },

  sectionCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 4,
    padding: SPACING.lg + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.lg,
    ...SHADOWS.sm,
  },

  sectionCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.lg - 2,
  },

  sectionIconBox: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.lg - 2,
    backgroundColor: COLORS.primarySoft,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.black,
  },

  sectionTitleDark: {
    color: COLORS.textDark,
  },

  sectionDescription: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.medium,
    marginTop: SPACING.xs - 1,
  },

  sectionDescriptionDark: {
    color: COLORS.mutedDark,
  },

  statusOption: {
    borderRadius: RADIUS.xl - 2,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg - 2,
    marginBottom: SPACING.md,
    backgroundColor: COLORS.card,
    flexDirection: "row",
    alignItems: "center",
  },

  statusOptionDark: {
    backgroundColor: COLORS.backgroundDark,
    borderColor: COLORS.borderDark,
  },

  statusOptionActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.infoSoft,
  },

  statusOptionActiveDark: {
    borderColor: "#60A5FA",
    backgroundColor: COLORS.borderDark,
  },

  radioOuter: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: COLORS.mutedDark,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },

  radioOuterActive: {
    borderColor: COLORS.primary,
  },

  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },

  statusIconBox: {
    width: 54,
    height: 54,
    borderRadius: RADIUS.lg - 1,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },

  statusContent: {
    flex: 1,
  },

  statusTitle: {
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.black,
  },

  statusDescription: {
    fontSize: FONT_SIZE.sm + 1,
    color: COLORS.muted,
    fontWeight: FONT_WEIGHT.medium,
    lineHeight: LINE_HEIGHT.sm + 1,
    marginTop: SPACING.xs - 1,
  },

  statusDescriptionDark: {
    color: COLORS.mutedDark,
  },

  selectedCheck: {
    marginLeft: SPACING.sm,
  },

  noteInput: {
    minHeight: 116,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.mutedDark,
    padding: SPACING.lg - 2,
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    textAlignVertical: "top",
  },

  noteInputDark: {
    backgroundColor: COLORS.backgroundDark,
    borderColor: "#334155",
    color: COLORS.textDark,
  },

  charCount: {
    color: COLORS.mutedDark,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.bold,
    textAlign: "right",
    marginTop: SPACING.sm,
  },

  actionRow: {
    flexDirection: "row",
    gap: SPACING.md - 2,
    marginTop: SPACING.xs,
  },

  cancelButton: {
    flex: 1,
    minHeight: 54,
    borderRadius: RADIUS.lg - 1,
    borderWidth: 1.4,
    borderColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  cancelButtonDark: {
    borderColor: "#60A5FA",
  },

  cancelText: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.md + 1,
    fontWeight: FONT_WEIGHT.black,
  },

  cancelTextDark: {
    color: "#60A5FA",
  },

  submitButton: {
    flex: 1.4,
    minHeight: 54,
    borderRadius: RADIUS.lg - 1,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm,
  },

  submitButtonDisabled: {
    opacity: 0.7,
  },

  submitText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.md + 1,
    fontWeight: FONT_WEIGHT.black,
  },
});

export default styles;