import { StyleSheet } from "react-native";

import COLORS from "./colors";
import { SPACING, RADIUS, LAYOUT } from "./spacing";
import { FONT_SIZE, FONT_WEIGHT, LINE_HEIGHT } from "./typography";
import SHADOWS from "./shadows";

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  container: {
    flex: 1,
    padding: SPACING.xl,
    backgroundColor: COLORS.background,
  },

  heroCard: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.xxl,
    padding: SPACING.xl + 2,
    marginBottom: SPACING.lg + 2,
  },

  heroTitle: {
    fontSize: 26,
    fontWeight: FONT_WEIGHT.black,
    color: COLORS.white,
    marginBottom: 8,
  },

  heroText: {
    fontSize: 14,
    color: COLORS.primarySoft,
    lineHeight: 21,
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.lg + 2,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md + 2,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    marginBottom: SPACING.md,
  },

  iconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.infoSoft,
    justifyContent: "center",
    alignItems: "center",
  },

  cardTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: FONT_WEIGHT.black,
    color: COLORS.text,
  },

  cardText: {
    fontSize: 14,
    color: COLORS.muted,
    lineHeight: 21,
  },

  row: {
    flexDirection: "row",
    gap: SPACING.sm + 2,
    marginTop: SPACING.md + 2,
  },

  primaryButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: RADIUS.md + 2,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm,
  },

  secondaryButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: RADIUS.md + 2,
    backgroundColor: COLORS.infoSoft,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.primarySoft,
  },

  primaryButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: FONT_WEIGHT.black,
  },

  secondaryButtonText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: FONT_WEIGHT.black,
  },

  badge: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.successSoft,
    color: "#166534",
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    fontSize: 12,
    fontWeight: FONT_WEIGHT.black,
    marginTop: 8,
  },
});

export default styles;