import { StyleSheet } from "react-native";

import COLORS from "./colors";
import { SPACING, RADIUS, LAYOUT } from "./spacing";
import { FONT_SIZE, FONT_WEIGHT, LINE_HEIGHT } from "./typography";
import SHADOWS from "./shadows";

const styles = StyleSheet.create({
  loadingBox: {
    marginTop: 30,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl + 2,
    padding: SPACING.xxxl - 4,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  loadingBoxDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
  },

  loadingText: {
    marginTop: SPACING.md,
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: FONT_WEIGHT.bold,
  },

  loadingTextDark: {
    color: COLORS.mutedDark,
  },

  errorBox: {
    backgroundColor: COLORS.dangerSoft,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg + 2,
    borderWidth: 1,
    borderColor: "#FECACA",
    marginBottom: SPACING.lg,
  },

  errorBoxDark: {
    backgroundColor: "#450A0A",
    borderColor: "#7F1D1D",
  },

  errorTitle: {
    fontSize: 17,
    color: COLORS.danger,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: 6,
  },

  errorTitleDark: {
    color: "#FCA5A5",
  },

  errorText: {
    color: COLORS.danger,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: FONT_WEIGHT.medium,
  },

  errorTextDark: {
    color: "#FECACA",
  },

  retryButton: {
    marginTop: SPACING.md + 2,
    minHeight: 46,
    borderRadius: RADIUS.md + 1,
    borderWidth: 1,
    borderColor: COLORS.danger,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm,
  },

  retryText: {
    color: COLORS.danger,
    fontWeight: FONT_WEIGHT.black,
    fontSize: 14,
  },

  heroCard: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xxl,
    padding: SPACING.xxl,
    marginBottom: SPACING.lg + 2,
    minHeight: 170,
    overflow: "hidden",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 5,
  },

  heroCardDark: {
    backgroundColor: COLORS.borderDark,
    shadowOpacity: 0,
  },

  heroSmallText: {
    color: "#E0F2FE",
    fontSize: 16,
    fontWeight: FONT_WEIGHT.extraBold,
    marginBottom: SPACING.md,
  },

  heroTitle: {
    color: COLORS.white,
    fontSize: 28,
    lineHeight: 35,
    fontWeight: FONT_WEIGHT.black,
    maxWidth: "75%",
  },

  heroDescription: {
    color: COLORS.infoSoft,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: FONT_WEIGHT.medium,
    marginTop: SPACING.md,
    maxWidth: "75%",
  },

  heroIcon: {
    position: "absolute",
    right: -4,
    bottom: 12,
    opacity: 0.22,
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -6,
    marginBottom: SPACING.sm + 2,
  },

  statCardWrapper: {
    width: "50%",
    paddingHorizontal: 6,
    marginBottom: SPACING.md,
  },

  statCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    minHeight: 96,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.055,
    shadowRadius: 12,
    elevation: 3,
  },

  statCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    shadowOpacity: 0,
  },

  statIconBox: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.lg,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  statValue: {
    fontSize: 29,
    color: COLORS.text,
    fontWeight: FONT_WEIGHT.black,
    lineHeight: 34,
  },

  statValueDark: {
    color: COLORS.textDark,
  },

  statLabel: {
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: FONT_WEIGHT.bold,
    marginTop: 2,
  },

  statLabelDark: {
    color: COLORS.mutedDark,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
    marginBottom: SPACING.md,
  },

  sectionTitle: {
    fontSize: 21,
    color: COLORS.text,
    fontWeight: FONT_WEIGHT.black,
  },

  sectionTitleDark: {
    color: COLORS.textDark,
  },

  seeAllText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.black,
  },

  deliveryCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl + 2,
    padding: SPACING.lg + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md + 2,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.055,
    shadowRadius: 12,
    elevation: 3,
  },

  deliveryCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    shadowOpacity: 0,
  },

  deliveryTop: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  deliveryIconBox: {
    width: 58,
    height: 58,
    borderRadius: 19,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  deliveryContent: {
    flex: 1,
  },

  deliveryTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: 8,
  },

  deliveryTitleDark: {
    color: COLORS.textDark,
  },

  infoLine: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },

  infoText: {
    marginLeft: 7,
    color: COLORS.muted,
    fontSize: 13.5,
    fontWeight: FONT_WEIGHT.bold,
  },

  infoTextDark: {
    color: COLORS.mutedDark,
  },

  badgeColumn: {
    alignItems: "flex-end",
    marginLeft: 8,
  },

  badge: {
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 7,
    borderRadius: RADIUS.md - 2,
    marginBottom: 7,
    flexDirection: "row",
    alignItems: "center",
  },

  badgeText: {
    fontSize: 12,
    fontWeight: FONT_WEIGHT.black,
  },

  actionRow: {
    flexDirection: "row",
    marginTop: SPACING.lg,
    gap: SPACING.sm + 2,
  },

  outlineButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: RADIUS.md + 1,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm,
  },

  outlineButtonDark: {
    borderColor: "#60A5FA",
  },

  primaryButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: RADIUS.md + 1,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm,
  },

  primaryButtonDark: {
    backgroundColor: COLORS.primaryDark,
  },

  outlineButtonText: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.black,
    fontSize: 14,
  },

  outlineButtonTextDark: {
    color: "#60A5FA",
  },

  primaryButtonText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.black,
    fontSize: 14,
  },

  recentCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl - 1,
    padding: SPACING.md + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },

  recentCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    shadowOpacity: 0,
  },

  recentIconBox: {
    width: 54,
    height: 54,
    borderRadius: RADIUS.lg,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 13,
  },

  recentMiddle: {
    flex: 1,
  },

  recentTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: 5,
  },

  recentTitleDark: {
    color: COLORS.textDark,
  },

  recentMeta: {
    color: COLORS.muted,
    fontSize: 12.5,
    fontWeight: FONT_WEIGHT.bold,
    lineHeight: 18,
  },

  recentMetaDark: {
    color: COLORS.mutedDark,
  },

  recentActions: {
    alignItems: "flex-end",
    marginLeft: 8,
  },

  smallButton: {
    minWidth: 104,
    minHeight: 36,
    borderRadius: RADIUS.md - 2,
    borderWidth: 1.2,
    borderColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 6,
  },

  smallButtonDark: {
    borderColor: "#60A5FA",
  },

  smallButtonText: {
    color: COLORS.primary,
    fontSize: 12.5,
    fontWeight: FONT_WEIGHT.black,
  },

  smallButtonTextDark: {
    color: "#60A5FA",
  },

  emptyCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    marginBottom: SPACING.md + 2,
  },

  emptyCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
  },

  emptyText: {
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: FONT_WEIGHT.bold,
    textAlign: "center",
    marginTop: 10,
    lineHeight: 20,
  },

  emptyTextDark: {
    color: COLORS.mutedDark,
  },
});

export default styles;