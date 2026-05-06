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

  errorBox: {
    backgroundColor: "#FEF2F2",
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: "#FECACA",
    marginBottom: 14,
  },

  errorText: {
    color: "#DC2626",
    fontSize: 14,
    fontWeight: "800",
    lineHeight: 20,
  },

  retryButton: {
    marginTop: 12,
    minHeight: 44,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#DC2626",
    justifyContent: "center",
    alignItems: "center",
  },

  retryText: {
    color: "#DC2626",
    fontWeight: "900",
  },

  hero: {
    backgroundColor: "#3B82F6",
    borderRadius: 28,
    padding: 20,
    marginBottom: 16,
    overflow: "hidden",
  },

  heroDark: {
    backgroundColor: "#1E293B",
  },

  heroTop: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  heroIconBox: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  heroContent: {
    flex: 1,
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 6,
  },

  heroDestination: {
    color: "#DBEAFE",
    fontSize: 14,
    fontWeight: "800",
  },

  heroMetaRow: {
    flexDirection: "row",
    marginTop: 18,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.22)",
    paddingTop: 14,
  },

  heroMetaItem: {
    flex: 1,
  },

  heroMetaLabel: {
    color: "#BFDBFE",
    fontSize: 12,
    fontWeight: "800",
    marginBottom: 5,
  },

  heroMetaValue: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },

  heroVehicle: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
  },

  heroVehicleText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "800",
    marginLeft: 8,
  },

  badge: {
    minHeight: 32,
    paddingHorizontal: 10,
    borderRadius: 999,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    alignSelf: "flex-start",
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "900",
  },

  section: {
    marginBottom: 16,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },

  sectionTitle: {
    color: "#0F172A",
    fontSize: 18,
    fontWeight: "900",
    marginLeft: 8,
  },

  sectionTitleDark: {
    color: "#F8FAFC",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    overflow: "hidden",
  },

  cardDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
  },

  infoRow: {
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E8F0",
    flexDirection: "row",
    alignItems: "center",
  },

  infoRowDark: {
    borderBottomColor: "#1E293B",
  },

  infoLabel: {
    flex: 1,
    color: "#64748B",
    fontSize: 13,
    fontWeight: "800",
  },

  infoLabelDark: {
    color: "#CBD5E1",
  },

  infoValue: {
    flex: 1.1,
    color: "#0F172A",
    fontSize: 13.5,
    fontWeight: "900",
    textAlign: "right",
  },

  infoValueDark: {
    color: "#F8FAFC",
  },

  descriptionBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  descriptionBoxDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
  },

  descriptionText: {
    color: "#334155",
    fontSize: 14,
    lineHeight: 22,
    fontWeight: "600",
  },

  descriptionTextDark: {
    color: "#CBD5E1",
  },

  productsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    overflow: "hidden",
  },

  productsCardDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
  },

  productHeader: {
    flexDirection: "row",
    backgroundColor: "#F8FAFC",
    paddingVertical: 12,
    paddingHorizontal: 12,
  },

  productHeaderDark: {
    backgroundColor: "#020617",
  },

  productHeaderText: {
    color: "#64748B",
    fontSize: 12,
    fontWeight: "900",
  },

  productRow: {
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },

  productRowDark: {
    borderTopColor: "#1E293B",
  },

  productText: {
    color: "#0F172A",
    fontSize: 13,
    fontWeight: "700",
  },

  productTextDark: {
    color: "#F8FAFC",
  },

  productNameCol: {
    flex: 1.7,
  },

  productSmallCol: {
    flex: 1,
    alignItems: "center",
  },

  productFooter: {
    flexDirection: "row",
    backgroundColor: "#F8FAFC",
    paddingVertical: 13,
    paddingHorizontal: 12,
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
  },

  productFooterDark: {
    backgroundColor: "#020617",
    borderTopColor: "#1E293B",
  },

  productFooterLabel: {
    flex: 1,
    color: "#0F172A",
    fontSize: 13,
    fontWeight: "900",
  },

  productFooterLabelDark: {
    color: "#F8FAFC",
  },

  productFooterValue: {
    color: "#2563EB",
    fontSize: 14,
    fontWeight: "900",
  },

  assignedCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    flexDirection: "row",
    alignItems: "center",
  },

  assignedCardDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  assignedName: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "900",
  },

  assignedNameDark: {
    color: "#F8FAFC",
  },

  assignedSubtitle: {
    color: "#64748B",
    fontSize: 13,
    fontWeight: "700",
    marginTop: 3,
  },

  assignedSubtitleDark: {
    color: "#CBD5E1",
  },

  importantBox: {
    backgroundColor: "#EFF6FF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#BFDBFE",
    padding: 14,
    flexDirection: "row",
    marginBottom: 18,
  },

  importantBoxDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E3A8A",
  },

  importantTitle: {
    color: "#1E40AF",
    fontSize: 13,
    fontWeight: "900",
    marginBottom: 4,
  },

  importantText: {
    color: "#334155",
    fontSize: 13,
    lineHeight: 19,
    fontWeight: "600",
  },

  importantTextDark: {
    color: "#CBD5E1",
  },

  actionRow: {
    flexDirection: "row",
    gap: 10,
  },

  backButton: {
    flex: 1,
    minHeight: 54,
    borderRadius: 17,
    borderWidth: 1.4,
    borderColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 7,
  },

  backButtonDark: {
    borderColor: "#60A5FA",
  },

  backButtonText: {
    color: "#3B82F6",
    fontSize: 14,
    fontWeight: "900",
  },

  backButtonTextDark: {
    color: "#60A5FA",
  },

  updateButton: {
    flex: 1,
    minHeight: 54,
    borderRadius: 17,
    backgroundColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 7,
  },

  updateButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "900",
  },
});

export default styles;