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
    marginBottom: SPACING.lg,
  },

  sectionTitleDark: {
    color: COLORS.textDark,
  },

  label: {
    color: "#334155",
    fontSize: 14,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: 8,
  },

  labelDark: {
    color: COLORS.border,
  },

  input: {
    minHeight: 54,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.mutedDark,
    paddingHorizontal: SPACING.md + 2,
    color: COLORS.text,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.extraBold,
    marginBottom: SPACING.md + 2,
  },

  inputDark: {
    backgroundColor: "#111827",
    borderColor: "#334155",
    color: COLORS.textDark,
  },

  textArea: {
    minHeight: 105,
    paddingTop: 14,
    textAlignVertical: "top",
  },

  selectButton: {
    minHeight: 54,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.mutedDark,
    paddingHorizontal: SPACING.md + 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: SPACING.md + 2,
  },

  selectButtonDark: {
    backgroundColor: "#111827",
    borderColor: "#334155",
  },

  selectText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.extraBold,
    flex: 1,
    paddingRight: 12,
  },

  selectTextDark: {
    color: COLORS.textDark,
  },

  selectPlaceholder: {
    color: COLORS.mutedDark,
  },

  row2: {
    flexDirection: "row",
    gap: SPACING.md,
  },

  half: {
    flex: 1,
  },

  helperText: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 21,
    fontWeight: FONT_WEIGHT.bold,
    marginBottom: SPACING.md + 2,
  },

  helperTextDark: {
    color: COLORS.mutedDark,
  },

  productCard: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.lg + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md + 2,
    marginBottom: SPACING.md,
  },

  productCardDark: {
    backgroundColor: "#111827",
    borderColor: "#334155",
  },

  productTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: SPACING.md,
  },

  productTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.black,
  },

  productTitleDark: {
    color: COLORS.textDark,
  },

  removeText: {
    color: COLORS.danger,
    fontSize: 13,
    fontWeight: FONT_WEIGHT.black,
  },

  addButton: {
    minHeight: 50,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.infoSoft,
    borderWidth: 1,
    borderColor: "#BFDBFE",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
  },

  addButtonDark: {
    backgroundColor: COLORS.borderDark,
    borderColor: "#334155",
  },

  addText: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.black,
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

  submitButton: {
    minHeight: 58,
    borderRadius: RADIUS.lg + 2,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm + 2,
    marginBottom: SPACING.lg + 2,
  },

  submitButtonDisabled: {
    opacity: 0.7,
  },

  submitText: {
    color: COLORS.white,
    fontSize: 17,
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
    fontSize: 20,
    fontWeight: FONT_WEIGHT.black,
  },

  modalTitleDark: {
    color: COLORS.textDark,
  },

  modalClose: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.md + 2,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },

  optionItem: {
    minHeight: 54,
    borderRadius: RADIUS.lg,
    paddingHorizontal: SPACING.md + 2,
    backgroundColor: COLORS.background,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: "center",
    marginBottom: SPACING.sm + 2,
  },

  optionItemDark: {
    backgroundColor: "#111827",
    borderColor: "#334155",
  },

  optionText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.black,
  },

  optionTextDark: {
    color: COLORS.textDark,
  },

  optionSubText: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: FONT_WEIGHT.bold,
  },

  optionSubTextDark: {
    color: COLORS.mutedDark,
  },
});

export default styles;