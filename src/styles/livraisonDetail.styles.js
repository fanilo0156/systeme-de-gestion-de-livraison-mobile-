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

  errorBox: {
    backgroundColor: COLORS.dangerSoft,
    borderRadius: RADIUS.xl - 2,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: "#FECACA",
    marginBottom: SPACING.lg - 2,
  },

  errorText: {
    color: COLORS.danger,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.extraBold,
    lineHeight: LINE_HEIGHT.md - 1,
  },

  retryButton: {
    marginTop: SPACING.md,
    minHeight: 44,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.danger,
    justifyContent: "center",
    alignItems: "center",
  },

  retryText: {
    color: COLORS.danger,
    fontWeight: FONT_WEIGHT.black,
  },

  hero: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: RADIUS.xxl,
    padding: SPACING.xl,
    marginBottom: SPACING.lg,
    overflow: "hidden",
    ...SHADOWS.primary,
  },

  heroDark: {
    backgroundColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  heroTop: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  heroIconBox: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.lg - 2,
  },

  heroContent: {
    flex: 1,
  },

  heroTitle: {
    color: COLORS.white,
    fontSize: FONT_SIZE.xxl,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.sm - 2,
  },

  heroDestination: {
    color: COLORS.primarySoft,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.extraBold,
  },

  heroMetaRow: {
    flexDirection: "row",
    marginTop: SPACING.xl - 2,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.22)",
    paddingTop: SPACING.lg - 2,
  },

  heroMetaItem: {
    flex: 1,
  },

  heroMetaLabel: {
    color: "#BFDBFE",
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.extraBold,
    marginBottom: SPACING.xs + 1,
  },

  heroMetaValue: {
    color: COLORS.white,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.black,
  },

  heroVehicle: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: SPACING.lg - 2,
  },

  heroVehicleText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.extraBold,
    marginLeft: SPACING.sm,
  },

  badge: {
    minHeight: 32,
    paddingHorizontal: SPACING.md - 2,
    borderRadius: RADIUS.pill,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    alignSelf: "flex-start",
  },

  badgeText: {
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.black,
  },

  section: {
    marginBottom: SPACING.lg,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.md - 2,
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.xl,
    fontWeight: FONT_WEIGHT.black,
    marginLeft: SPACING.sm,
  },

  sectionTitleDark: {
    color: COLORS.textDark,
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
    ...SHADOWS.sm,
  },

  cardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  infoRow: {
    minHeight: 48,
    paddingHorizontal: SPACING.lg - 2,
    paddingVertical: SPACING.md - 1,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
  },

  infoRowDark: {
    borderBottomColor: COLORS.borderDark,
  },

  infoLabel: {
    flex: 1,
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.extraBold,
  },

  infoLabelDark: {
    color: COLORS.mutedDark,
  },

  infoValue: {
    flex: 1.1,
    color: COLORS.text,
    fontSize: FONT_SIZE.md - 0.5,
    fontWeight: FONT_WEIGHT.black,
    textAlign: "right",
  },

  infoValueDark: {
    color: COLORS.textDark,
  },

  descriptionBox: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },

  descriptionBoxDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  descriptionText: {
    color: "#334155",
    fontSize: FONT_SIZE.md,
    lineHeight: LINE_HEIGHT.md + 1,
    fontWeight: FONT_WEIGHT.medium,
  },

  descriptionTextDark: {
    color: COLORS.mutedDark,
  },

  productsCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
    ...SHADOWS.sm,
  },

  productsCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  productHeader: {
    flexDirection: "row",
    backgroundColor: COLORS.background,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
  },

  productHeaderDark: {
    backgroundColor: COLORS.backgroundDark,
  },

  productHeaderText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm,
    fontWeight: FONT_WEIGHT.black,
  },

  productRow: {
    flexDirection: "row",
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  productRowDark: {
    borderTopColor: COLORS.borderDark,
  },

  productText: {
    color: COLORS.text,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.bold,
  },

  productTextDark: {
    color: COLORS.textDark,
  },

  productNameCol: {
    flex: 1.7,
  },

  productSmallCol: {
    flex: 1,
    alignItems: "center",
    textAlign: "center",
  },

  productFooter: {
    flexDirection: "row",
    backgroundColor: COLORS.background,
    paddingVertical: SPACING.md + 1,
    paddingHorizontal: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  productFooterDark: {
    backgroundColor: COLORS.backgroundDark,
    borderTopColor: COLORS.borderDark,
  },

  productFooterLabel: {
    flex: 1,
    color: COLORS.text,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.black,
  },

  productFooterLabelDark: {
    color: COLORS.textDark,
  },

  productFooterValue: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.black,
  },

  assignedCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    ...SHADOWS.sm,
  },

  assignedCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    ...SHADOWS.none,
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.lg - 2,
  },

  assignedName: {
    color: COLORS.text,
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.black,
  },

  assignedNameDark: {
    color: COLORS.textDark,
  },

  assignedSubtitle: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.bold,
    marginTop: SPACING.xs - 1,
  },

  assignedSubtitleDark: {
    color: COLORS.mutedDark,
  },

  importantBox: {
    backgroundColor: COLORS.infoSoft,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: "#BFDBFE",
    padding: SPACING.lg - 2,
    flexDirection: "row",
    marginBottom: SPACING.lg + 2,
  },

  importantBoxDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: "#1E3A8A",
  },

  importantTitle: {
    color: "#1E40AF",
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.xs,
  },

  importantText: {
    color: "#334155",
    fontSize: FONT_SIZE.sm + 1,
    lineHeight: LINE_HEIGHT.sm + 1,
    fontWeight: FONT_WEIGHT.medium,
  },

  importantTextDark: {
    color: COLORS.mutedDark,
  },

  actionRow: {
    flexDirection: "row",
    gap: SPACING.md - 2,
  },

  backButton: {
    flex: 1,
    minHeight: 54,
    borderRadius: RADIUS.lg - 1,
    borderWidth: 1.4,
    borderColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm - 1,
  },

  backButtonDark: {
    borderColor: "#60A5FA",
  },

  backButtonText: {
    color: COLORS.primary,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.black,
  },

  backButtonTextDark: {
    color: "#60A5FA",
  },

  updateButton: {
    flex: 1,
    minHeight: 54,
    borderRadius: RADIUS.lg - 1,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm - 1,
  },

  updateButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.black,
  },
});

export default styles;