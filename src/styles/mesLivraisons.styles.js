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
    paddingHorizontal: LAYOUT.screenPadding,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.xxxl,
  },

  loadingBox: {
    marginTop: SPACING.xxxl,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl,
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

  statsRow: {
    flexDirection: "row",
    gap: SPACING.md - 2,
    marginBottom: SPACING.lg,
  },

  statCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl - 1,
    padding: SPACING.lg - 2,
    borderWidth: 1,
    borderColor: COLORS.border,
    minHeight: 104,
    justifyContent: "center",
    ...SHADOWS.sm,
  },

  statCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  statIconBox: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.lg - 2,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md - 2,
  },

  statValue: {
    fontSize: FONT_SIZE.title - 1,
    fontWeight: FONT_WEIGHT.black,
    color: COLORS.text,
  },

  statValueDark: {
    color: COLORS.textDark,
  },

  statLabel: {
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.bold,
    color: COLORS.muted,
  },

  statLabelDark: {
    color: COLORS.mutedDark,
  },

  searchBox: {
    minHeight: 56,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.lg - 1,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.lg - 2,
    ...SHADOWS.sm,
  },

  searchBoxDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    paddingVertical: SPACING.md - 2,
    marginLeft: SPACING.md - 2,
  },

  searchInputDark: {
    color: COLORS.textDark,
  },

  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.md - 2,
    marginBottom: SPACING.lg - 2,
  },

  filterButton: {
    minHeight: 43,
    paddingHorizontal: SPACING.xl - 2,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.mutedDark,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  filterButtonDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: "#334155",
  },

  filterButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  filterText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.black,
  },

  filterTextDark: {
    color: COLORS.mutedDark,
  },

  filterTextActive: {
    color: COLORS.white,
  },

  dateFilterBox: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.xl - 2,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
    ...SHADOWS.sm,
  },

  dateFilterBoxDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  dateFilterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },

  dateInput: {
    flex: 1,
    minHeight: 46,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.mutedDark,
    paddingHorizontal: SPACING.md,
    color: COLORS.text,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.extraBold,
  },

  dateInputDark: {
    backgroundColor: COLORS.backgroundDark,
    borderColor: "#334155",
    color: COLORS.textDark,
  },

  applyDateButton: {
    minHeight: 46,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: SPACING.lg - 2,
  },

  applyDateText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.black,
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 4,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md + 1,
    ...SHADOWS.sm,
  },

  cardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  iconBox: {
    width: 72,
    height: 72,
    borderRadius: RADIUS.xl - 2,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.lg - 2,
  },

  content: {
    flex: 1,
  },

  cardTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg - 1,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.sm,
  },

  cardTitleDark: {
    color: COLORS.textDark,
  },

  infoLine: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.sm - 2,
  },

  infoText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md - 0.5,
    fontWeight: FONT_WEIGHT.bold,
    marginLeft: SPACING.sm - 1,
  },

  infoTextDark: {
    color: COLORS.mutedDark,
  },

  badgeColumn: {
    alignItems: "flex-end",
    marginLeft: SPACING.sm,
  },

  badge: {
    minHeight: 34,
    paddingHorizontal: SPACING.md - 2,
    borderRadius: RADIUS.md - 3,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginBottom: SPACING.sm,
  },

  badgeText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.black,
  },

  actions: {
    flexDirection: "row",
    gap: SPACING.sm,
    marginTop: SPACING.lg - 2,
  },

  secondaryAction: {
    flex: 1,
    minHeight: 44,
    borderRadius: RADIUS.md,
    borderWidth: 1.3,
    borderColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm - 2,
  },

  secondaryActionDark: {
    borderColor: "#60A5FA",
  },

  secondaryText: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.black,
  },

  secondaryTextDark: {
    color: "#60A5FA",
  },

  primaryAction: {
    flex: 1,
    minHeight: 44,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm - 2,
  },

  confirmAction: {
    flex: 1,
    minHeight: 44,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.success,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm - 2,
  },

  primaryText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.black,
  },

  emptyBox: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 4,
    padding: SPACING.xxxl - 6,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    marginTop: SPACING.xl,
    ...SHADOWS.sm,
  },

  emptyBoxDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  emptyTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.black,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm - 2,
    textAlign: "center",
  },

  emptyTitleDark: {
    color: COLORS.textDark,
  },

  emptyText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    lineHeight: LINE_HEIGHT.md,
    fontWeight: FONT_WEIGHT.medium,
    textAlign: "center",
  },

  emptyTextDark: {
    color: COLORS.mutedDark,
  },
});

export default styles;