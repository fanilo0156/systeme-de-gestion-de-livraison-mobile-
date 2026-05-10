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
    paddingTop: 54,
    paddingHorizontal: LAYOUT.screenPadding,
    paddingBottom: 120,
  },

  backButton: {
    alignSelf: "flex-start",
    minHeight: 45,
    borderRadius: RADIUS.md + 2,
    paddingHorizontal: SPACING.md + 2,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.xl + 2,
  },

  backButtonDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
  },

  backIcon: {
    marginRight: 8,
  },

  backText: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.black,
  },

  backTextDark: {
    color: COLORS.border,
  },

  header: {
    marginBottom: SPACING.xl + 2,
  },

  subtitle: {
    color: COLORS.muted,
    fontSize: 16,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: 6,
  },

  subtitleDark: {
    color: COLORS.mutedDark,
  },

  title: {
    color: COLORS.text,
    fontSize: 38,
    lineHeight: 44,
    fontWeight: FONT_WEIGHT.black,
    letterSpacing: -0.8,
  },

  titleDark: {
    color: COLORS.textDark,
  },

  heroCard: {
    minHeight: 150,
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xxl,
    paddingHorizontal: SPACING.xxl,
    paddingVertical: 26,
    justifyContent: "center",
    marginBottom: SPACING.xl + 2,
  },

  heroSmallText: {
    color: COLORS.primarySoft,
    fontSize: 16,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.sm + 2,
  },

  heroTitle: {
    color: COLORS.white,
    fontSize: 31,
    lineHeight: 38,
    fontWeight: FONT_WEIGHT.black,
  },

  heroBadges: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: SPACING.lg + 2,
  },

  badge: {
    minHeight: 36,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    marginRight: 8,
    marginBottom: 8,
  },

  badgeIcon: {
    marginRight: 6,
  },

  badgeText: {
    fontSize: 13,
    fontWeight: FONT_WEIGHT.black,
  },

  section: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 2,
    padding: SPACING.lg + 2,
    marginBottom: SPACING.lg + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },

  sectionDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    shadowOpacity: 0,
    elevation: 0,
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: 21,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: SPACING.md,
  },

  sectionTitleDark: {
    color: COLORS.textDark,
  },

  detailRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: "#F1F5F9",
  },

  detailRowDark: {
    borderBottomColor: COLORS.borderDark,
  },

  detailIconBox: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.md + 2,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  detailContent: {
    flex: 1,
  },

  detailLabel: {
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: FONT_WEIGHT.extraBold,
  },

  detailLabelDark: {
    color: COLORS.mutedDark,
  },

  detailValue: {
    marginTop: 4,
    color: COLORS.text,
    fontSize: 16,
    fontWeight: FONT_WEIGHT.black,
    lineHeight: 22,
  },

  detailValueDark: {
    color: COLORS.textDark,
  },

  loadingBox: {
    marginTop: 80,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 2,
    padding: SPACING.xxl,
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
    fontSize: 15,
    fontWeight: FONT_WEIGHT.extraBold,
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
  },

  errorTitle: {
    color: COLORS.danger,
    fontSize: 16,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: 6,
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
});

export default styles;