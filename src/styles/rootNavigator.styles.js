import { StyleSheet } from "react-native";

import COLORS from "./colors";
import { SPACING, RADIUS, LAYOUT } from "./spacing";
import { FONT_SIZE, FONT_WEIGHT, LINE_HEIGHT } from "./typography";
import SHADOWS from "./shadows";

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.xl,
  },

  loadingCard: {
    width: "100%",
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 2,
    padding: SPACING.xxxl - 4,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 6,
  },

  loader: {
    marginTop: SPACING.lg + 2,
    marginBottom: SPACING.md + 2,
  },

  loadingTitle: {
    fontSize: 22,
    fontWeight: FONT_WEIGHT.black,
    color: COLORS.text,
    marginBottom: 6,
  },

  loadingText: {
    fontSize: 14,
    color: COLORS.muted,
    textAlign: "center",
  },
});

export default styles;