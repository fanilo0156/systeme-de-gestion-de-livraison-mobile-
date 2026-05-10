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

  scrollContent: {
    paddingTop: SPACING.xxxl + SPACING.xxl,
    paddingHorizontal: LAYOUT.screenPadding,
    paddingBottom: LAYOUT.bottomTabsHeight + SPACING.xxxl,
  },

  header: {
    marginBottom: SPACING.xl,
  },

  eyebrow: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.black,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: SPACING.sm,
  },

  title: {
    color: COLORS.text,
    fontSize: FONT_SIZE.hero + 8,
    lineHeight: LINE_HEIGHT.title + 10,
    fontWeight: FONT_WEIGHT.black,
    letterSpacing: -0.8,
  },

  titleDark: {
    color: COLORS.textDark,
  },

  subtitle: {
    color: COLORS.muted,
    marginTop: SPACING.sm,
    fontSize: FONT_SIZE.md + 2,
    lineHeight: LINE_HEIGHT.lg,
    fontWeight: FONT_WEIGHT.extraBold,
  },

  subtitleDark: {
    color: COLORS.mutedDark,
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.md,
    marginBottom: SPACING.lg,
  },

  statCard: {
    width: "48%",
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl + 2,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },

  statCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  statIconBox: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.lg - 2,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.md,
  },

  statLabel: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.black,
    textTransform: "uppercase",
  },

  statLabelDark: {
    color: COLORS.mutedDark,
  },

  statValue: {
    marginTop: SPACING.xs + 1,
    color: COLORS.text,
    fontSize: FONT_SIZE.xxl + 2,
    fontWeight: FONT_WEIGHT.black,
  },

  statValueDark: {
    color: COLORS.textDark,
  },

  statSubText: {
    marginTop: SPACING.xs,
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.bold,
  },

  statSubTextDark: {
    color: COLORS.mutedDark,
  },

  searchBox: {
    minHeight: 56,
    borderRadius: RADIUS.xl - 2,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm + 2,
    marginBottom: SPACING.lg,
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
    fontSize: FONT_SIZE.md + 1,
    fontWeight: FONT_WEIGHT.extraBold,
  },

  searchInputDark: {
    color: COLORS.textDark,
  },

  filtersContainer: {
    marginBottom: SPACING.xl,
  },

  filtersTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.md,
  },

  filtersTitleDark: {
    color: COLORS.textDark,
  },

  filtersRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.sm,
  },

  filterButton: {
    minHeight: 44,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.xs,
    maxWidth: "100%",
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
    fontSize: FONT_SIZE.sm + 1,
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
    borderRadius: RADIUS.pill,
    backgroundColor: "#E2E8F0",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: SPACING.sm - 2,
  },

  filterCountActive: {
    backgroundColor: "rgba(255,255,255,0.22)",
  },

  filterCountText: {
    color: "#475569",
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.black,
  },

  filterCountTextActive: {
    color: COLORS.white,
  },

  sectionHeader: {
    marginBottom: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.black,
    flex: 1,
    paddingRight: SPACING.sm,
  },

  sectionTitleDark: {
    color: COLORS.textDark,
  },

  resultText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.black,
  },

  resultTextDark: {
    color: COLORS.mutedDark,
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 2,
    padding: SPACING.lg,
    marginBottom: SPACING.md + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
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
    width: 62,
    height: 62,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.successSoft,
    alignItems: "center",
    justifyContent: "center",
    marginRight: SPACING.lg - 2,
  },

  cardContent: {
    flex: 1,
    paddingRight: SPACING.sm,
  },

  cardTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg + 2,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.sm,
  },

  cardTitleDark: {
    color: COLORS.textDark,
  },

  infoLine: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: SPACING.xs + 1,
    gap: SPACING.sm - 1,
  },

  infoText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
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
    paddingHorizontal: SPACING.md - 2,
    flexDirection: "row",
    alignItems: "center",
  },

  badgeText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.black,
  },

  detailButton: {
    marginTop: SPACING.lg,
    height: 46,
    borderRadius: RADIUS.lg - 2,
    backgroundColor: "#EFF6FF",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: SPACING.sm,
  },

  detailButtonDark: {
    backgroundColor: "#1E293B",
  },

  detailText: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.black,
  },

  loadingBox: {
    marginTop: SPACING.xxxl,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 2,
    padding: SPACING.xxl,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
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
    color: "#991B1B",
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.xs + 1,
  },

  errorText: {
    color: "#B91C1C",
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    lineHeight: LINE_HEIGHT.md,
  },

  retryButton: {
    marginTop: SPACING.md,
    alignSelf: "flex-start",
    minHeight: 42,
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
    ...SHADOWS.sm,
  },

  emptyCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  emptyTitle: {
    marginTop: SPACING.md,
    color: COLORS.text,
    fontSize: FONT_SIZE.xl + 2,
    fontWeight: FONT_WEIGHT.black,
    textAlign: "center",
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
});

export default styles;