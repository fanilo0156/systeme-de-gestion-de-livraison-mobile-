import { StyleSheet } from "react-native";

import COLORS from "./colors";
import { SPACING, RADIUS, LAYOUT } from "./spacing";
import { FONT_SIZE, FONT_WEIGHT, LINE_HEIGHT } from "./typography";
import SHADOWS from "./shadows";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    minHeight: 94,
    paddingTop: 10,
    paddingBottom: 26,
    paddingHorizontal: SPACING.sm + 2,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
    elevation: 16,
  },

  containerDark: {
    backgroundColor: COLORS.cardDark,
    borderTopColor: COLORS.borderDark,
  },

  item: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: RADIUS.lg,
    paddingVertical: 6,
  },

  activeItem: {
    backgroundColor: COLORS.infoSoft,
  },

  activeItemDark: {
    backgroundColor: COLORS.borderDark,
  },

  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: RADIUS.lg - 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 3,
  },

  activeIconCircle: {
    backgroundColor: COLORS.primaryLight,
  },

  label: {
    fontSize: 11,
    fontWeight: FONT_WEIGHT.extraBold,
    color: COLORS.muted,
  },

  activeLabel: {
    color: COLORS.primaryLight,
  },

  labelDark: {
    color: COLORS.mutedDark,
  },
});

export default styles;