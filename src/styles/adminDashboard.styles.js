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
    paddingHorizontal: LAYOUT.screenPadding,
    paddingTop: Platform.OS === "android" ? (StatusBar.currentHeight || 0) + 10 : 12,
    paddingBottom: SPACING.xxxl,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: SPACING.lg,
  },

  hello: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.extraBold,
    marginBottom: 4,
  },

  helloDark: {
    color: COLORS.mutedDark,
  },

  title: {
    color: COLORS.text,
    fontSize: FONT_SIZE.title,
    fontWeight: FONT_WEIGHT.black,
    lineHeight: LINE_HEIGHT.title,
  },

  titleDark: {
    color: COLORS.textDark,
  },

  subtitle: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.bold,
    marginTop: 3,
  },

  subtitleDark: {
    color: COLORS.mutedDark,
  },

  headerButton: {
    width: 52,
    height: 52,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.card,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },

  headerButtonDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  heroCard: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xxl,
    padding: SPACING.xl,
    marginBottom: SPACING.lg,
    overflow: "hidden",
    ...SHADOWS.primary,
  },

  heroCardDark: {
    backgroundColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  heroSmallText: {
    color: COLORS.primarySoft,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.extraBold,
    marginBottom: SPACING.sm,
  },

  heroTitle: {
    color: COLORS.white,
    fontSize: FONT_SIZE.hero - 2,
    lineHeight: 36,
    fontWeight: FONT_WEIGHT.black,
    maxWidth: "78%",
  },

  heroText: {
    color: COLORS.infoSoft,
    fontSize: FONT_SIZE.md,
    lineHeight: LINE_HEIGHT.lg,
    fontWeight: FONT_WEIGHT.medium,
    marginTop: SPACING.md,
    maxWidth: "78%",
  },

  heroIcon: {
    position: "absolute",
    right: -4,
    bottom: 12,
    opacity: 0.18,
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -6,
    marginBottom: SPACING.sm,
  },

  statWrapper: {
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
    minHeight: 112,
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
    borderRadius: RADIUS.md + 2,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.md,
  },

  statValue: {
    color: COLORS.text,
    fontSize: 27,
    fontWeight: FONT_WEIGHT.black,
    lineHeight: 32,
  },

  statValueDark: {
    color: COLORS.textDark,
  },

  statLabel: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm + 1,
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
    marginTop: SPACING.lg,
    marginBottom: SPACING.md,
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.black,
  },

  sectionTitleDark: {
    color: COLORS.textDark,
  },

  seeAllText: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.black,
  },

  quickGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -6,
  },

  quickWrapper: {
    width: "50%",
    paddingHorizontal: 6,
    marginBottom: SPACING.md,
  },

  quickCard: {
    minHeight: 96,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    justifyContent: "center",
    ...SHADOWS.sm,
  },

  quickCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  quickIconBox: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.md + 1,
    backgroundColor: COLORS.primarySoft,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },

  quickText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.black,
  },

  quickTextDark: {
    color: COLORS.textDark,
  },

  deliveryCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
    ...SHADOWS.sm,
  },

  deliveryCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  deliveryTop: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  deliveryIconBox: {
    width: 56,
    height: 56,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.primarySoft,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },

  deliveryContent: {
    flex: 1,
  },

  deliveryTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.sm,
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
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.bold,
    marginLeft: 7,
  },

  infoTextDark: {
    color: COLORS.mutedDark,
  },

  badgeColumn: {
    alignItems: "flex-end",
    marginLeft: SPACING.sm,
  },

  badge: {
    minHeight: 32,
    paddingHorizontal: SPACING.md - 2,
    borderRadius: RADIUS.md - 2,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginBottom: SPACING.sm,
  },

  badgeText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.black,
  },

  emptyCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    marginBottom: SPACING.md,
  },

  emptyCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
  },

  emptyText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    textAlign: "center",
    marginTop: SPACING.sm,
  },

  emptyTextDark: {
    color: COLORS.mutedDark,
  },

  loadingBox: {
    marginTop: SPACING.xxxl,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl,
    padding: SPACING.xxxl,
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
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    marginTop: SPACING.md,
  },

  loadingTextDark: {
    color: COLORS.mutedDark,
  },

  errorBox: {
    backgroundColor: COLORS.dangerSoft,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: "#FECACA",
    marginBottom: SPACING.lg,
  },

  errorTitle: {
    color: COLORS.danger,
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.xs,
  },

  errorText: {
    color: COLORS.danger,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    lineHeight: LINE_HEIGHT.md,
  },

  retryButton: {
    minHeight: 46,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.danger,
    justifyContent: "center",
    alignItems: "center",
    marginTop: SPACING.md,
  },

  retryText: {
    color: COLORS.danger,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.black,
  },
});

export default styles;