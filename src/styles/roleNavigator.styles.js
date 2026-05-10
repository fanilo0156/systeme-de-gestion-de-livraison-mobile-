import { StyleSheet } from "react-native";

import COLORS from "./colors";
import { SPACING, RADIUS, LAYOUT } from "./spacing";
import { FONT_SIZE, FONT_WEIGHT, LINE_HEIGHT } from "./typography";
import SHADOWS from "./shadows";

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    padding: SPACING.xl,
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 2,
    padding: SPACING.xxl,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 6,
  },

  title: {
    fontSize: 26,
    fontWeight: FONT_WEIGHT.black,
    color: COLORS.text,
    marginTop: SPACING.lg,
    marginBottom: 8,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 15,
    color: COLORS.muted,
    textAlign: "center",
    lineHeight: 22,
    marginBottom: SPACING.xl,
  },

  infoBox: {
    width: "100%",
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.xl,
  },

  infoLabel: {
    fontSize: 12,
    color: COLORS.muted,
    fontWeight: FONT_WEIGHT.bold,
    marginTop: 6,
  },

  infoValue: {
    fontSize: 16,
    color: COLORS.text,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: 8,
  },

  errorBox: {
    width: "100%",
    backgroundColor: COLORS.dangerSoft,
    borderRadius: RADIUS.md + 2,
    padding: SPACING.md + 2,
    borderWidth: 1,
    borderColor: "#FECACA",
    marginBottom: SPACING.xl,
  },

  errorText: {
    color: COLORS.danger,
    fontWeight: FONT_WEIGHT.extraBold,
    textAlign: "center",
  },

  logoutButton: {
    width: "100%",
    height: 54,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.primary,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: SPACING.sm,
  },

  logoutButtonDanger: {
    width: "100%",
    height: 54,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.danger,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: SPACING.sm,
  },

  logoutText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.black,
  },
});

export default styles;