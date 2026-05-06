import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  pageDark: {
    backgroundColor: "#020617",
  },

  content: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 28,
  },

  loadingBox: {
    marginTop: 30,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  loadingBoxDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
  },

  loadingText: {
    marginTop: 12,
    color: "#64748B",
    fontSize: 14,
    fontWeight: "700",
  },

  loadingTextDark: {
    color: "#CBD5E1",
  },

  messageBox: {
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
  },

  errorBox: {
    backgroundColor: "#FEF2F2",
    borderColor: "#FECACA",
  },

  successBox: {
    backgroundColor: "#F0FDF4",
    borderColor: "#BBF7D0",
  },

  errorText: {
    color: "#DC2626",
    fontSize: 13,
    fontWeight: "800",
    lineHeight: 19,
  },

  successText: {
    color: "#16A34A",
    fontSize: 13,
    fontWeight: "800",
    lineHeight: 19,
  },

  summaryCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 16,
  },

  summaryCardDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
  },

  summaryTop: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  summaryIconBox: {
    width: 70,
    height: 70,
    borderRadius: 20,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  summaryTitle: {
    color: "#0F172A",
    fontSize: 19,
    fontWeight: "900",
    marginBottom: 8,
  },

  summaryTitleDark: {
    color: "#F8FAFC",
  },

  infoLine: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 7,
  },

  infoText: {
    color: "#64748B",
    fontSize: 14,
    fontWeight: "700",
    marginLeft: 8,
  },

  infoTextDark: {
    color: "#CBD5E1",
  },

  badgeRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 14,
  },

  badge: {
    minHeight: 34,
    paddingHorizontal: 10,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "900",
  },

  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 16,
  },

  sectionCardDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  sectionIconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  sectionTitle: {
    color: "#0F172A",
    fontSize: 18,
    fontWeight: "900",
  },

  sectionTitleDark: {
    color: "#F8FAFC",
  },

  sectionDescription: {
    color: "#64748B",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 3,
  },

  sectionDescriptionDark: {
    color: "#CBD5E1",
  },

  statusOption: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 14,
    marginBottom: 12,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
  },

  statusOptionDark: {
    backgroundColor: "#020617",
    borderColor: "#1E293B",
  },

  statusOptionActive: {
    borderColor: "#3B82F6",
    backgroundColor: "#EFF6FF",
  },

  statusOptionActiveDark: {
    borderColor: "#60A5FA",
    backgroundColor: "#1E293B",
  },

  radioOuter: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: "#94A3B8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  radioOuterActive: {
    borderColor: "#3B82F6",
  },

  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#3B82F6",
  },

  statusIconBox: {
    width: 54,
    height: 54,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  statusContent: {
    flex: 1,
  },

  statusTitle: {
    fontSize: 16,
    fontWeight: "900",
  },

  statusDescription: {
    fontSize: 13,
    color: "#64748B",
    fontWeight: "600",
    lineHeight: 19,
    marginTop: 3,
  },

  statusDescriptionDark: {
    color: "#CBD5E1",
  },

  selectedCheck: {
    marginLeft: 8,
  },

  noteInput: {
    minHeight: 116,
    borderRadius: 18,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    padding: 14,
    color: "#0F172A",
    fontSize: 14,
    fontWeight: "700",
    textAlignVertical: "top",
  },

  noteInputDark: {
    backgroundColor: "#020617",
    borderColor: "#334155",
    color: "#F8FAFC",
  },

  charCount: {
    color: "#94A3B8",
    fontSize: 12,
    fontWeight: "700",
    textAlign: "right",
    marginTop: 8,
  },

  actionRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 4,
  },

  cancelButton: {
    flex: 1,
    minHeight: 54,
    borderRadius: 17,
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
    fontSize: 15,
    fontWeight: "900",
  },

  cancelTextDark: {
    color: "#60A5FA",
  },

  submitButton: {
    flex: 1.4,
    minHeight: 54,
    borderRadius: 17,
    backgroundColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },

  submitButtonDisabled: {
    opacity: 0.7,
  },

  submitText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
});

export default styles;