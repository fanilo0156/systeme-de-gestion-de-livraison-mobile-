import { Platform, StatusBar, StyleSheet } from "react-native";

import COLORS from "./colors";
import { SPACING, RADIUS } from "./spacing";
import { FONT_SIZE, FONT_WEIGHT, LINE_HEIGHT } from "./typography";
import SHADOWS from "./shadows";

const styles = StyleSheet.create({
  fixedWrapper: {
    position: "absolute",
    top: Platform.OS === "android" ? (StatusBar.currentHeight || 0) + 18 : 52,
    right: 24,
    zIndex: 999,
    elevation: 999,
  },

  notificationButton: {
    width: 62,
    height: 62,
    borderRadius: 22,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
    ...SHADOWS.md,
  },

  notificationButtonDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  badge: {
    position: "absolute",
    top: 7,
    right: 7,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 5,
    backgroundColor: "#EF4444",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: COLORS.card,
  },

  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: FONT_WEIGHT.black,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15,23,42,0.45)",
    justifyContent: "flex-end",
  },

  modalCard: {
    maxHeight: "78%",
    backgroundColor: COLORS.card,
    borderTopLeftRadius: RADIUS.xxl,
    borderTopRightRadius: RADIUS.xxl,
    padding: SPACING.lg,
  },

  modalCardDark: {
    backgroundColor: COLORS.cardDark,
  },

  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: SPACING.lg,
  },

  modalTitleBox: {
    flex: 1,
    paddingRight: SPACING.md,
  },

  modalTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.black,
  },

  modalTitleDark: {
    color: COLORS.textDark,
  },

  modalSubtitle: {
    marginTop: SPACING.xs,
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
  },

  modalSubtitleDark: {
    color: COLORS.mutedDark,
  },

  closeButton: {
    width: 44,
    height: 44,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
  },

  closeButtonDark: {
    backgroundColor: COLORS.backgroundDark,
  },

  emptyBox: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.xxxl,
  },

  emptyTitle: {
    marginTop: SPACING.md,
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.black,
  },

  emptyTitleDark: {
    color: COLORS.textDark,
  },

  emptyText: {
    marginTop: SPACING.sm,
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    textAlign: "center",
    lineHeight: LINE_HEIGHT.md,
  },

  emptyTextDark: {
    color: COLORS.mutedDark,
  },

  notificationItem: {
    minHeight: 78,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
  },

  notificationItemDark: {
    backgroundColor: COLORS.backgroundDark,
    borderColor: COLORS.borderDark,
  },

  itemIconBox: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginRight: SPACING.md,
  },

  itemContent: {
    flex: 1,
    minWidth: 0,
  },

  itemTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md + 1,
    fontWeight: FONT_WEIGHT.black,
  },

  itemTitleDark: {
    color: COLORS.textDark,
  },

  itemText: {
    marginTop: SPACING.xs,
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.bold,
  },

  itemTextDark: {
    color: COLORS.mutedDark,
  },

  clearButton: {
    minHeight: 48,
    borderRadius: RADIUS.lg,
    backgroundColor: "#FEE2E2",
    alignItems: "center",
    justifyContent: "center",
    marginTop: SPACING.sm,
  },

  clearButtonText: {
    color: "#B91C1C",
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.black,
  },
});

export default styles;