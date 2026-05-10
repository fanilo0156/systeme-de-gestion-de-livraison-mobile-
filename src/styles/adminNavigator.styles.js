import { StyleSheet } from "react-native";

import COLORS from "./colors";
import { SPACING, RADIUS, LAYOUT } from "./spacing";
import { FONT_SIZE, FONT_WEIGHT, LINE_HEIGHT } from "./typography";
import SHADOWS from "./shadows";

export const adminNavigatorStyles = StyleSheet.create({
  placeholderPage: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.xxl,
  },

  placeholderPageDark: {
    backgroundColor: COLORS.backgroundDark,
  },

  placeholderCard: {
    width: "100%",
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 2,
    padding: SPACING.xxl,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    shadowColor: COLORS.text,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },

  placeholderCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    shadowOpacity: 0,
    elevation: 0,
  },

  placeholderIcon: {
    marginBottom: SPACING.md,
  },

  placeholderTitle: {
    color: COLORS.text,
    fontSize: 24,
    fontWeight: FONT_WEIGHT.black,
    textAlign: "center",
    marginBottom: 8,
  },

  placeholderTitleDark: {
    color: COLORS.textDark,
  },

  placeholderSubtitle: {
    color: COLORS.muted,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.bold,
    lineHeight: 22,
    textAlign: "center",
  },

  placeholderSubtitleDark: {
    color: COLORS.mutedDark,
  },
});

export function getAdminTabBarStyle(isDark) {
  return {
    height: 74,
    paddingTop: 8,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderTopColor: isDark ? COLORS.borderDark : COLORS.border,
    backgroundColor: isDark ? COLORS.text : COLORS.white,
  };
}

export const adminTabLabelStyle = {
  fontSize: 11,
  fontWeight: FONT_WEIGHT.extraBold,
};