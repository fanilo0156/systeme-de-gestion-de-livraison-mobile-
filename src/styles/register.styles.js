import { StyleSheet } from "react-native";

import COLORS from "./colors";
import { SPACING, RADIUS } from "./spacing";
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
    marginBottom: SPACING.xxl,
  },

  logoCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
  },

  appName: {
    fontSize: 28,
    fontWeight: FONT_WEIGHT.black,
    color: COLORS.white,
    textAlign: "center",
    marginBottom: SPACING.sm,
  },

  subtitle: {
    fontSize: FONT_SIZE.md + 1,
    color: COLORS.primarySoft,
    textAlign: "center",
    lineHeight: LINE_HEIGHT.md + 1,
    maxWidth: 320,
  },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xxl - 2,
    padding: SPACING.xxl - 2,
    ...SHADOWS.lg,
  },

  cardHeader: {
    marginBottom: SPACING.xl,
  },

  title: {
    fontSize: FONT_SIZE.title - 2,
    fontWeight: FONT_WEIGHT.black,
    color: COLORS.text,
    marginBottom: SPACING.sm - 2,
  },

  description: {
    fontSize: FONT_SIZE.md,
    color: COLORS.muted,
    lineHeight: LINE_HEIGHT.md,
    fontWeight: FONT_WEIGHT.medium,
  },

  messageBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    padding: SPACING.md,
    borderRadius: RADIUS.lg - 2,
    marginBottom: SPACING.lg,
    borderWidth: 1,
  },

  errorBox: {
    backgroundColor: COLORS.dangerSoft,
    borderColor: "#FECACA",
  },

  successBox: {
    backgroundColor: COLORS.successSoft,
    borderColor: "#BBF7D0",
  },

  errorText: {
    flex: 1,
    color: COLORS.danger,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.bold,
    lineHeight: LINE_HEIGHT.sm,
  },

  successText: {
    flex: 1,
    color: COLORS.success,
    fontSize: FONT_SIZE.sm + 1,
    fontWeight: FONT_WEIGHT.bold,
    lineHeight: LINE_HEIGHT.sm,
  },

  field: {
    marginBottom: SPACING.lg,
  },

  label: {
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.extraBold,
    color: "#334155",
    marginBottom: SPACING.sm,
  },

  inputWrapper: {
    minHeight: 54,
    borderWidth: 1,
    borderColor: COLORS.mutedDark,
    backgroundColor: COLORS.background,
    borderRadius: RADIUS.lg - 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: SPACING.lg - 2,
  },

  inputIcon: {
    marginRight: SPACING.md - 2,
  },

  input: {
    flex: 1,
    color: COLORS.text,
    fontSize: FONT_SIZE.md + 1,
    fontWeight: FONT_WEIGHT.medium,
    paddingVertical: SPACING.md,
  },

  eyeButton: {
    paddingLeft: SPACING.md - 2,
    paddingVertical: SPACING.sm,
  },

  roleList: {
    gap: SPACING.md - 2,
  },

  roleOption: {
    minHeight: 72,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.mutedDark,
    backgroundColor: COLORS.background,
    padding: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
  },

  roleOptionActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.infoSoft,
  },

  roleIconBox: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.lg - 2,
    backgroundColor: COLORS.primarySoft,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },

  roleIconBoxActive: {
    backgroundColor: COLORS.primary,
  },

  roleContent: {
    flex: 1,
  },

  roleTitle: {
    color: COLORS.text,
    fontSize: FONT_SIZE.md + 1,
    fontWeight: FONT_WEIGHT.black,
    marginBottom: 3,
  },

  roleTitleActive: {
    color: COLORS.primaryDark,
  },

  roleDescription: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.sm + 0.5,
    fontWeight: FONT_WEIGHT.bold,
    lineHeight: LINE_HEIGHT.sm,
  },

  roleDescriptionActive: {
    color: COLORS.primary,
  },

  registerButton: {
    minHeight: 56,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.md - 2,
    marginTop: SPACING.xs,
    ...SHADOWS.primary,
  },

  registerButtonDisabled: {
    opacity: 0.75,
  },

  registerButtonText: {
    color: COLORS.white,
    fontSize: FONT_SIZE.lg,
    fontWeight: FONT_WEIGHT.black,
  },

  loginLinkBox: {
    marginTop: SPACING.lg,
    alignItems: "center",
  },

  loginLinkText: {
    color: COLORS.muted,
    fontSize: FONT_SIZE.md,
    fontWeight: FONT_WEIGHT.bold,
    textAlign: "center",
  },

  loginLinkStrong: {
    color: COLORS.primary,
    fontWeight: FONT_WEIGHT.black,
  },

  footerText: {
    marginTop: SPACING.xl,
    color: COLORS.primarySoft,
    fontSize: FONT_SIZE.sm,
    textAlign: "center",
    fontWeight: FONT_WEIGHT.medium,
  },
});

export default styles;