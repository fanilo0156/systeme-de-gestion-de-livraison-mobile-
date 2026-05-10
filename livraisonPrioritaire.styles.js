import { StyleSheet } from "react-native";

import COLORS from "./colors";
import { SPACING, RADIUS } from "./spacing";
import { FONT_SIZE, FONT_WEIGHT, LINE_HEIGHT } from "./typography";
import SHADOWS from "./shadows";

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl,
    padding: SPACING.lg,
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

  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: SPACING.lg,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    paddingRight: SPACING.md,
  },

  titleIconBox: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.lg,
    backgroundColor: "#FFEDD5",
    alignItems: "center",
    justifyContent: "center",
    marginRight: SPACING.md,
  },

  titleBox: {
    flex: 1,
    minWidth: 0,
  },

  title: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.black,
    lineHeight: LINE_HEIGHT.lg,
  },

  titleDark: {
    color: COLORS.textDark,
  },

  subtitle: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.bold,
    marginTop: SPACING.xs,
    lineHeight: LINE_HEIGHT.sm + 2,
  },

  subtitleDark: {
    color: COLORS.mutedDark,
  },

  refreshButton: {
    minHeight: 40,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.xs,
  },

  refreshButtonDisabled: {
    opacity: 0.65,
  },

  refreshText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.black,
  },

  loadingContent: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.xl,
  },

  loadingText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    marginTop: SPACING.md,
    textAlign: "center",
  },

  loadingTextDark: {
    color: COLORS.mutedDark,
  },

  errorBox: {
    backgroundColor: COLORS.dangerSoft,
    borderWidth: 1,
    borderColor: "#FECACA",
    borderRadius: RADIUS.lg,
    padding: SPACING.md,
  },

  errorTitle: {
    color: COLORS.danger,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.xs,
  },

  errorText: {
    color: "#991B1B",
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.bold,
    lineHeight: LINE_HEIGHT.md,
  },

  emptyBox: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.xl,
  },

  emptyIconBox: {
    width: 62,
    height: 62,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.md,
  },

  emptyTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.black,
    textAlign: "center",
  },

  emptyTitleDark: {
    color: COLORS.textDark,
  },

  emptyText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    lineHeight: LINE_HEIGHT.md,
    textAlign: "center",
    marginTop: SPACING.sm,
  },

  emptyTextDark: {
    color: COLORS.mutedDark,
  },

  mainContent: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  deliveryIconBox: {
    width: 66,
    height: 66,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginRight: SPACING.md,
  },

  deliveryContent: {
    flex: 1,
    minWidth: 0,
  },

  deliveryTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.sm,
  },

  deliveryTitleDark: {
    color: COLORS.textDark,
  },

  infoLine: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.sm - 2,
  },

  infoText: {
    flex: 1,
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.bold,
    marginLeft: SPACING.sm,
    lineHeight: LINE_HEIGHT.sm + 2,
  },

  infoTextDark: {
    color: COLORS.mutedDark,
  },

  badgeColumn: {
    marginLeft: SPACING.sm,
    alignItems: "flex-end",
    gap: SPACING.sm,
  },

  badge: {
    minHeight: 32,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md - 2,
    flexDirection: "row",
    alignItems: "center",
  },

  badgeText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.black,
    marginLeft: 5,
  },

  detailsGrid: {
    marginTop: SPACING.lg,
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -5,
  },

  detailWrapper: {
    width: "50%",
    paddingHorizontal: 5,
    marginBottom: SPACING.sm,
  },

  detailCard: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    minHeight: 82,
  },

  detailCardDark: {
    backgroundColor: COLORS.backgroundDark,
    borderColor: COLORS.borderDark,
  },

  detailLabel: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.black,
    marginTop: SPACING.sm,
  },

  detailLabelDark: {
    color: COLORS.mutedDark,
  },

  detailValue: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.black,
    marginTop: SPACING.xs,
  },

  detailValueDark: {
    color: COLORS.textDark,
  },
});

export default styles;