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

  listContent: {
    paddingTop: 54,
    paddingHorizontal: LAYOUT.screenPadding,
    paddingBottom: 120,
  },

  header: {
    marginBottom: SPACING.xl + 2,
    flexDirection: "row",
    alignItems: "flex-start",
  },

  hello: {
    color: COLORS.muted,
    fontSize: 16,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: 6,
  },

  helloDark: {
    color: COLORS.mutedDark,
  },

  title: {
    color: COLORS.text,
    fontSize: 40,
    lineHeight: 46,
    fontWeight: FONT_WEIGHT.black,
    letterSpacing: -0.8,
  },

  titleDark: {
    color: COLORS.textDark,
  },

  subtitle: {
    color: COLORS.muted,
    marginTop: 8,
    fontSize: 16,
    lineHeight: 23,
    fontWeight: FONT_WEIGHT.extraBold,
  },

  subtitleDark: {
    color: COLORS.mutedDark,
  },

  searchBox: {
    minHeight: 58,
    borderRadius: RADIUS.lg + 2,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm + 2,
    marginBottom: SPACING.lg,
  },

  searchBoxDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
  },

  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.bold,
  },

  searchInputDark: {
    color: COLORS.textDark,
  },

  filtersContainer: {
    marginBottom: SPACING.xl + 2,
  },

  filtersTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.md,
  },

  filtersTitleDark: {
    color: COLORS.textDark,
  },

  filtersRow: {
    gap: SPACING.sm + 2,
    paddingRight: 20,
  },

  filterButton: {
    minHeight: 42,
    borderRadius: RADIUS.md + 2,
    paddingHorizontal: SPACING.md + 2,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.mutedDark,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },

  filterButtonDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
  },

  filterButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  filterText: {
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: FONT_WEIGHT.black,
  },

  filterTextDark: {
    color: COLORS.mutedDark,
  },

  filterTextActive: {
    color: COLORS.white,
  },

  filterCount: {
    minWidth: 24,
    height: 24,
    borderRadius: RADIUS.md - 2,
    backgroundColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },

  filterCountActive: {
    backgroundColor: "rgba(255,255,255,0.22)",
  },

  filterCountText: {
    color: "#475569",
    fontSize: 12,
    fontWeight: FONT_WEIGHT.black,
  },

  filterCountTextActive: {
    color: COLORS.white,
  },

  sectionHeader: {
    marginBottom: SPACING.md + 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: 23,
    fontWeight: FONT_WEIGHT.black,
  },

  sectionTitleDark: {
    color: COLORS.textDark,
  },

  resultText: {
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: FONT_WEIGHT.black,
  },

  resultTextDark: {
    color: COLORS.mutedDark,
  },

  deliveryCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 2,
    padding: SPACING.lg,
    marginBottom: SPACING.md + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },

  deliveryCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
  },

  deliveryTop: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  deliveryIconBox: {
    width: 64,
    height: 64,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  deliveryContent: {
    flex: 1,
    paddingRight: 8,
  },

  deliveryTitle: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: 8,
  },

  deliveryTitleDark: {
    color: COLORS.textDark,
  },

  infoLine: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
    gap: 7,
  },

  infoText: {
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: FONT_WEIGHT.extraBold,
    flex: 1,
  },

  infoTextDark: {
    color: COLORS.mutedDark,
  },

  badgeColumn: {
    alignItems: "flex-end",
    gap: SPACING.sm,
  },

  badge: {
    minHeight: 34,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.sm + 2,
    flexDirection: "row",
    alignItems: "center",
  },

  badgeText: {
    fontSize: 12,
    fontWeight: FONT_WEIGHT.black,
  },

  detailButton: {
    marginTop: SPACING.md + 2,
    height: 44,
    borderRadius: RADIUS.md + 2,
    backgroundColor: COLORS.infoSoft,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: SPACING.sm,
  },

  detailButtonDark: {
    backgroundColor: COLORS.borderDark,
  },

  detailText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: FONT_WEIGHT.black,
  },

  loadingBox: {
    marginTop: 90,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 2,
    padding: SPACING.xxl,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
  },

  loadingBoxDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
  },

  loadingText: {
    marginTop: SPACING.md,
    color: COLORS.muted,
    fontWeight: FONT_WEIGHT.extraBold,
  },

  loadingTextDark: {
    color: COLORS.mutedDark,
  },

  errorBox: {
    backgroundColor: COLORS.dangerSoft,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: "#FECACA",
  },

  errorTitle: {
    color: COLORS.danger,
    fontSize: 16,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: 5,
  },

  errorText: {
    color: COLORS.danger,
    fontSize: 14,
    fontWeight: FONT_WEIGHT.bold,
    lineHeight: 20,
  },

  retryButton: {
    marginTop: SPACING.md,
    alignSelf: "flex-start",
    minHeight: 40,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.danger,
    paddingHorizontal: SPACING.lg,
    alignItems: "center",
    justifyContent: "center",
  },

  retryText: {
    color: COLORS.white,
    fontWeight: FONT_WEIGHT.black,
  },

  emptyCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 2,
    padding: SPACING.xxl,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  emptyCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
  },

  emptyTitle: {
    marginTop: SPACING.md,
    color: COLORS.text,
    fontSize: 20,
    fontWeight: FONT_WEIGHT.black,
  },

  emptyTitleDark: {
    color: COLORS.textDark,
  },

  emptyText: {
    marginTop: 6,
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: FONT_WEIGHT.bold,
    textAlign: "center",
    lineHeight: 21,
  },

  emptyTextDark: {
    color: COLORS.mutedDark,
  },
});

export default styles;