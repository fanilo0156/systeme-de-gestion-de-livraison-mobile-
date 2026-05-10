import { StyleSheet } from "react-native";

import COLORS from "./colors";
import { SPACING, RADIUS, LAYOUT } from "./spacing";
import { FONT_SIZE, FONT_WEIGHT, LINE_HEIGHT } from "./typography";
import SHADOWS from "./shadows";

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },

  keyboardView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: SPACING.xl,
    backgroundColor: COLORS.primary,
  },

  header: {
    alignItems: "center",
    marginBottom: SPACING.xxxl - 4,
  },

  logoCircle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
  },

  appName: {
    fontSize: 29,
    fontWeight: FONT_WEIGHT.black,
    color: COLORS.white,
    textAlign: "center",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: COLORS.primarySoft,
    textAlign: "center",
    lineHeight: 22,
    maxWidth: 310,
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 2,
    padding: SPACING.xl + 2,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 8,
  },

  cardHeader: {
    marginBottom: SPACING.xl,
  },

  title: {
    fontSize: 25,
    fontWeight: FONT_WEIGHT.black,
    color: COLORS.text,
    marginBottom: 6,
  },

  description: {
    fontSize: 14,
    color: COLORS.muted,
    lineHeight: 21,
  },

  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    backgroundColor: COLORS.dangerSoft,
    borderWidth: 1,
    borderColor: "#FECACA",
    padding: SPACING.md,
    borderRadius: RADIUS.md + 2,
    marginBottom: SPACING.lg,
  },

  errorText: {
    flex: 1,
    color: COLORS.danger,
    fontSize: 13,
    fontWeight: FONT_WEIGHT.bold,
    lineHeight: 18,
  },

  successBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    backgroundColor: COLORS.successSoft,
    borderWidth: 1,
    borderColor: "#BBF7D0",
    padding: SPACING.md,
    borderRadius: RADIUS.md + 2,
    marginBottom: SPACING.lg,
  },

  successText: {
    flex: 1,
    color: COLORS.success,
    fontSize: 13,
    fontWeight: FONT_WEIGHT.bold,
    lineHeight: 18,
  },

  field: {
    marginBottom: SPACING.lg,
  },

  label: {
    fontSize: 14,
    fontWeight: FONT_WEIGHT.extraBold,
    color: "#334155",
    marginBottom: 8,
  },

  inputWrapper: {
    minHeight: 54,
    borderWidth: 1,
    borderColor: COLORS.mutedDark,
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.lg - 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.md + 2,
  },

  inputIcon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    color: COLORS.text,
    fontSize: 15,
    fontWeight: FONT_WEIGHT.medium,
    paddingVertical: 12,
  },

  eyeButton: {
    paddingLeft: 10,
    paddingVertical: 8,
  },

  loginButton: {
    minHeight: 56,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.sm + 2,
    marginTop: 4,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 12,
    elevation: 6,
  },

  loginButtonDisabled: {
    opacity: 0.75,
  },

  loginButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: FONT_WEIGHT.black,
  },

  helpBox: {
    flexDirection: "row",
    gap: SPACING.sm,
    backgroundColor: COLORS.infoSoft,
    borderRadius: RADIUS.md + 2,
    padding: SPACING.md,
    marginTop: SPACING.lg + 2,
  },

  helpText: {
    flex: 1,
    color: "#1E40AF",
    fontSize: 12.5,
    lineHeight: 18,
    fontWeight: FONT_WEIGHT.medium,
  },

  footerText: {
    marginTop: SPACING.xl + 2,
    color: COLORS.primarySoft,
    fontSize: 12,
    textAlign: "center",
    fontWeight: FONT_WEIGHT.medium,
  },
});

export default styles;