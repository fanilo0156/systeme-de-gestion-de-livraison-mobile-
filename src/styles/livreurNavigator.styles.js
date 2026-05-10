import { StyleSheet } from "react-native";

import COLORS from "./colors";
import { SPACING, RADIUS, LAYOUT } from "./spacing";
import { FONT_SIZE, FONT_WEIGHT, LINE_HEIGHT } from "./typography";
import SHADOWS from "./shadows";

const styles = StyleSheet.create({
  notificationButton: {
    width: 42,
    height: 42,
    borderRadius: RADIUS.xl - 1,
    backgroundColor: COLORS.infoSoft,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
    borderWidth: 1,
    borderColor: COLORS.primarySoft,
  },

  notificationBadge: {
    position: "absolute",
    top: 7,
    right: 8,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.danger,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
    borderWidth: 2,
    borderColor: COLORS.white,
  },

  notificationBadgeText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: FONT_WEIGHT.black,
  },

  tabBar: {
    height: 72,
    paddingTop: 8,
    paddingBottom: 10,
    backgroundColor: COLORS.card,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    elevation: 12,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },

  tabLabel: {
    fontSize: 11,
    fontWeight: FONT_WEIGHT.extraBold,
    marginTop: 2,
  },
});

export default styles;