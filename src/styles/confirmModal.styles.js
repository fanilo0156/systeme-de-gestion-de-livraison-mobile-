import { StyleSheet } from "react-native";

import COLORS from "./colors";
import { SPACING, RADIUS, LAYOUT } from "./spacing";
import { FONT_SIZE, FONT_WEIGHT, LINE_HEIGHT } from "./typography";
import SHADOWS from "./shadows";

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15,23,42,0.58)",
    justifyContent: "center",
    padding: SPACING.xl + 2,
  },

  modal: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 2,
    padding: SPACING.xl + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  modalDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
  },

  iconBox: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: COLORS.primarySoft,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: SPACING.md + 2,
  },

  iconBoxDark: {
    backgroundColor: "#1E3A8A",
  },

  title: {
    color: COLORS.text,
    fontSize: 21,
    fontWeight: FONT_WEIGHT.black,
    textAlign: "center",
    marginBottom: 8,
  },

  titleDark: {
    color: COLORS.textDark,
  },

  message: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 21,
    fontWeight: FONT_WEIGHT.medium,
    textAlign: "center",
    marginBottom: SPACING.xl,
  },

  messageDark: {
    color: COLORS.mutedDark,
  },

  actions: {
    flexDirection: "row",
    gap: SPACING.sm + 2,
  },

  cancelButton: {
    flex: 1,
    minHeight: 50,
    borderRadius: RADIUS.md + 2,
    borderWidth: 1.4,
    borderColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center",
  },

  cancelButtonDark: {
    borderColor: "#60A5FA",
  },

  cancelText: {
    color: COLORS.primaryLight,
    fontSize: 14,
    fontWeight: FONT_WEIGHT.black,
  },

  cancelTextDark: {
    color: "#60A5FA",
  },

  confirmButton: {
    flex: 1,
    minHeight: 50,
    borderRadius: RADIUS.md + 2,
    backgroundColor: COLORS.primaryLight,
    justifyContent: "center",
    alignItems: "center",
  },

  confirmButtonDisabled: {
    opacity: 0.75,
  },

  confirmText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: FONT_WEIGHT.black,
  },
});

export default styles;