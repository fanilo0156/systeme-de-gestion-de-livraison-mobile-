import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(15,23,42,0.58)",
    justifyContent: "center",
    padding: 22,
  },

  modal: {
    backgroundColor: "#FFFFFF",
    borderRadius: 26,
    padding: 22,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  modalDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
  },

  iconBox: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 14,
  },

  iconBoxDark: {
    backgroundColor: "#1E3A8A",
  },

  title: {
    color: "#0F172A",
    fontSize: 21,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 8,
  },

  titleDark: {
    color: "#F8FAFC",
  },

  message: {
    color: "#64748B",
    fontSize: 14,
    lineHeight: 21,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 20,
  },

  messageDark: {
    color: "#CBD5E1",
  },

  actions: {
    flexDirection: "row",
    gap: 10,
  },

  cancelButton: {
    flex: 1,
    minHeight: 50,
    borderRadius: 16,
    borderWidth: 1.4,
    borderColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
  },

  cancelButtonDark: {
    borderColor: "#60A5FA",
  },

  cancelText: {
    color: "#3B82F6",
    fontSize: 14,
    fontWeight: "900",
  },

  cancelTextDark: {
    color: "#60A5FA",
  },

  confirmButton: {
    flex: 1,
    minHeight: 50,
    borderRadius: 16,
    backgroundColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
  },

  confirmButtonDisabled: {
    opacity: 0.75,
  },

  confirmText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
});

export default styles;