import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    justifyContent: "center",
    padding: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 26,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.12,
    shadowRadius: 18,
    elevation: 6,
  },

  title: {
    fontSize: 26,
    fontWeight: "900",
    color: "#0F172A",
    marginTop: 16,
    marginBottom: 8,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 15,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 20,
  },

  infoBox: {
    width: "100%",
    backgroundColor: "#F8FAFC",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 20,
  },

  infoLabel: {
    fontSize: 12,
    color: "#64748B",
    fontWeight: "700",
    marginTop: 6,
  },

  infoValue: {
    fontSize: 16,
    color: "#0F172A",
    fontWeight: "900",
    marginBottom: 8,
  },

  errorBox: {
    width: "100%",
    backgroundColor: "#FEF2F2",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#FECACA",
    marginBottom: 20,
  },

  errorText: {
    color: "#DC2626",
    fontWeight: "800",
    textAlign: "center",
  },

  logoutButton: {
    width: "100%",
    height: 54,
    borderRadius: 18,
    backgroundColor: "#2563EB",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  logoutButtonDanger: {
    width: "100%",
    height: 54,
    borderRadius: 18,
    backgroundColor: "#DC2626",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },

  logoutText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
});

export default styles;