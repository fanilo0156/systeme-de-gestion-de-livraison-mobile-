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
    paddingBottom: 130,
  },

  header: {
    marginBottom: SPACING.xl + 2,
  },

  eyebrow: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: FONT_WEIGHT.black,
    letterSpacing: 1,
    textTransform: "uppercase",
    marginBottom: 8,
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

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.md,
    marginBottom: SPACING.lg + 2,
  },

  statCard: {
    width: "48%",
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl + 2,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },

  statCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    shadowOpacity: 0,
    elevation: 0,
  },

  statIcon: {
    width: 46,
    height: 46,
    borderRadius: RADIUS.md + 2,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.md,
  },

  statLabel: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: FONT_WEIGHT.black,
    textTransform: "uppercase",
  },

  statLabelDark: {
    color: COLORS.mutedDark,
  },

  statValue: {
    marginTop: 5,
    color: COLORS.text,
    fontSize: 24,
    fontWeight: FONT_WEIGHT.black,
  },

  statValueDark: {
    color: COLORS.textDark,
  },

  searchBox: {
    minHeight: 56,
    borderRadius: RADIUS.lg + 2,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: SPACING.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm + 2,
    marginBottom: SPACING.lg,
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
  },

  searchBoxDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    shadowOpacity: 0,
    elevation: 0,
  },

  searchInput: {
    flex: 1,
    color: COLORS.text,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.extraBold,
  },

  searchInputDark: {
    color: COLORS.textDark,
  },

  noticeError: {
    backgroundColor: COLORS.dangerSoft,
    borderColor: "#FECACA",
    borderWidth: 1,
    borderRadius: RADIUS.lg + 2,
    padding: SPACING.md + 2,
    marginBottom: SPACING.lg,
  },

  noticeSuccess: {
    backgroundColor: COLORS.successSoft,
    borderColor: "#BBF7D0",
    borderWidth: 1,
    borderRadius: RADIUS.lg + 2,
    padding: SPACING.md + 2,
    marginBottom: SPACING.lg,
  },

  noticeErrorText: {
    color: COLORS.danger,
    fontSize: 14,
    fontWeight: FONT_WEIGHT.extraBold,
    lineHeight: 20,
  },

  noticeSuccessText: {
    color: "#15803D",
    fontSize: 14,
    fontWeight: FONT_WEIGHT.extraBold,
    lineHeight: 20,
  },

  loadingCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 2,
    padding: SPACING.xxl,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
  },

  loadingCardDark: {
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

  emptyCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 2,
    padding: SPACING.xxl + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
  },

  emptyCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
  },

  emptyText: {
    marginTop: 10,
    color: COLORS.muted,
    fontSize: 16,
    fontWeight: FONT_WEIGHT.black,
    textAlign: "center",
  },

  emptyTextDark: {
    color: COLORS.mutedDark,
  },

  card: {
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

  cardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    shadowOpacity: 0,
    elevation: 0,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.md,
  },

  avatarMini: {
    width: 58,
    height: 58,
    borderRadius: RADIUS.lg + 2,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  avatarMiniText: {
    color: COLORS.primary,
    fontSize: 22,
    fontWeight: FONT_WEIGHT.black,
  },

  cardMainInfo: {
    flex: 1,
    minWidth: 0,
  },

  cardName: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: 4,
  },

  cardNameDark: {
    color: COLORS.textDark,
  },

  cardEmail: {
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: FONT_WEIGHT.extraBold,
  },

  cardEmailDark: {
    color: COLORS.mutedDark,
  },

  statusBadge: {
    minHeight: 36,
    borderRadius: RADIUS.md + 2,
    paddingHorizontal: SPACING.md,
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.md + 2,
  },

  statusIcon: {
    marginRight: 6,
  },

  statusText: {
    fontSize: 14,
    fontWeight: FONT_WEIGHT.black,
  },

  cardActions: {
    flexDirection: "row",
    gap: SPACING.sm + 2,
  },

  actionButton: {
    flex: 1,
    height: 48,
    borderRadius: RADIUS.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
  },

  viewButton: {
    backgroundColor: COLORS.infoSoft,
  },

  assignButton: {
    backgroundColor: "#ECFDF5",
  },

  assignButtonDisabled: {
    backgroundColor: "#F1F5F9",
  },

  viewButtonText: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.black,
  },

  assignButtonText: {
    color: COLORS.success,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.black,
  },

  assignButtonTextDisabled: {
    color: COLORS.mutedDark,
  },

  /*
   * Styles gardés pour compatibilité avec les anciens composants.
   * Ils évitent les erreurs si un ancien fichier utilise encore ces noms.
   */
  cardTop: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: RADIUS.lg + 2,
    backgroundColor: COLORS.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },

  avatarText: {
    color: COLORS.primary,
    fontSize: 22,
    fontWeight: FONT_WEIGHT.black,
  },

  cardContent: {
    flex: 1,
  },

  name: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: 5,
  },

  nameDark: {
    color: COLORS.textDark,
  },

  info: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 21,
    fontWeight: FONT_WEIGHT.extraBold,
  },

  infoDark: {
    color: COLORS.mutedDark,
  },

  badge: {
    minHeight: 34,
    borderRadius: RADIUS.md,
    paddingHorizontal: SPACING.sm + 2,
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    marginTop: 10,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: FONT_WEIGHT.black,
  },

  actionRow: {
    flexDirection: "row",
    gap: SPACING.sm + 2,
    marginTop: SPACING.md + 2,
  },

  actionText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: FONT_WEIGHT.black,
  },

  assignText: {
    color: COLORS.success,
  },

  actionButtonDisabled: {
    opacity: 0.45,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15,23,42,0.5)",
    justifyContent: "flex-end",
  },

  modalCard: {
    maxHeight: "82%",
    backgroundColor: COLORS.card,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: SPACING.lg + 2,
  },

  modalCardDark: {
    backgroundColor: COLORS.cardDark,
  },

  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: SPACING.md + 2,
  },

  modalTitle: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: FONT_WEIGHT.black,
    flex: 1,
    paddingRight: 12,
  },

  modalTitleDark: {
    color: COLORS.textDark,
  },

  closeButton: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.md + 2,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },

  detailRow: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.md + 2,
    padding: SPACING.md + 2,
    marginBottom: SPACING.sm + 2,
  },

  detailRowDark: {
    backgroundColor: "#111827",
  },

  detailLabel: {
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: 4,
  },

  detailLabelDark: {
    color: COLORS.mutedDark,
  },

  detailValue: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: FONT_WEIGHT.black,
  },

  detailValueDark: {
    color: COLORS.textDark,
  },

  assignHelp: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 21,
    fontWeight: FONT_WEIGHT.bold,
    marginBottom: SPACING.md + 2,
  },

  assignHelpDark: {
    color: COLORS.mutedDark,
  },

  deliveryItem: {
    borderRadius: RADIUS.lg,
    padding: SPACING.md + 2,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.sm + 2,
  },

  deliveryItemDark: {
    backgroundColor: "#111827",
    borderColor: "#334155",
  },

  deliveryItemSelected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.infoSoft,
  },

  deliveryTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.black,
  },

  deliveryTitleDark: {
    color: COLORS.textDark,
  },

  deliveryMeta: {
    color: COLORS.muted,
    marginTop: 5,
    fontSize: 13,
    fontWeight: FONT_WEIGHT.bold,
    lineHeight: 19,
  },

  deliveryMetaDark: {
    color: COLORS.mutedDark,
  },

  modalActions: {
    flexDirection: "row",
    gap: SPACING.sm + 2,
    marginTop: SPACING.md,
  },

  cancelButton: {
    flex: 1,
    height: 50,
    borderRadius: RADIUS.lg,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },

  confirmButton: {
    flex: 1,
    height: 50,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: SPACING.sm,
  },

  confirmButtonDisabled: {
    opacity: 0.5,
  },

  cancelText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.black,
  },

  confirmText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.black,
  },
});

export default styles;