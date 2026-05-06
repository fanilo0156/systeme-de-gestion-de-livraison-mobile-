import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#2563EB",
  },

  keyboardView: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#2563EB",
  },

  header: {
    alignItems: "center",
    marginBottom: 28,
  },

  logoCircle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
  },

  appName: {
    fontSize: 29,
    fontWeight: "900",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 15,
    color: "#DBEAFE",
    textAlign: "center",
    lineHeight: 22,
    maxWidth: 310,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 26,
    padding: 22,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 8,
  },

  cardHeader: {
    marginBottom: 20,
  },

  title: {
    fontSize: 25,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 6,
  },

  description: {
    fontSize: 14,
    color: "#64748B",
    lineHeight: 21,
  },

  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
    padding: 12,
    borderRadius: 16,
    marginBottom: 16,
  },

  errorText: {
    flex: 1,
    color: "#DC2626",
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 18,
  },

  successBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#F0FDF4",
    borderWidth: 1,
    borderColor: "#BBF7D0",
    padding: 12,
    borderRadius: 16,
    marginBottom: 16,
  },

  successText: {
    flex: 1,
    color: "#16A34A",
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 18,
  },

  field: {
    marginBottom: 16,
  },

  label: {
    fontSize: 14,
    fontWeight: "800",
    color: "#334155",
    marginBottom: 8,
  },

  inputWrapper: {
    minHeight: 54,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    backgroundColor: "#F8FAFC",
    borderRadius: 17,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
  },

  inputIcon: {
    marginRight: 10,
  },

  input: {
    flex: 1,
    color: "#0F172A",
    fontSize: 15,
    fontWeight: "600",
    paddingVertical: 12,
  },

  eyeButton: {
    paddingLeft: 10,
    paddingVertical: 8,
  },

  loginButton: {
    minHeight: 56,
    borderRadius: 18,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
    marginTop: 4,
    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.28,
    shadowRadius: 12,
    elevation: 6,
  },

  loginButtonDisabled: {
    opacity: 0.75,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "900",
  },

  helpBox: {
    flexDirection: "row",
    gap: 8,
    backgroundColor: "#EFF6FF",
    borderRadius: 16,
    padding: 12,
    marginTop: 18,
  },

  helpText: {
    flex: 1,
    color: "#1E40AF",
    fontSize: 12.5,
    lineHeight: 18,
    fontWeight: "600",
  },

  footerText: {
    marginTop: 22,
    color: "#DBEAFE",
    fontSize: 12,
    textAlign: "center",
    fontWeight: "600",
  },
});

export default styles;