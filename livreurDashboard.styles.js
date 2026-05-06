import { StyleSheet } from "react-native";

const COLORS = {
  primary: "#3B82F6",
  primaryDark: "#2563EB",
  primarySoft: "#DBEAFE",

  background: "#F8FAFC",
  backgroundDark: "#020617",

  card: "#FFFFFF",
  cardDark: "#0F172A",

  text: "#0F172A",
  textDark: "#F8FAFC",

  muted: "#64748B",
  mutedDark: "#CBD5E1",

  border: "#E2E8F0",
  borderDark: "#1E293B",

  orange: "#F59E0B",
  orangeSoft: "#FEF3C7",

  green: "#16A34A",
  greenSoft: "#DCFCE7",

  red: "#DC2626",
  redSoft: "#FEE2E2",
};

const styles = StyleSheet.create({
  loadingBox: {
    marginTop: 30,
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 28,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  loadingBoxDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
  },

  loadingText: {
    marginTop: 12,
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: "700",
  },

  loadingTextDark: {
    color: COLORS.mutedDark,
  },

  errorBox: {
    backgroundColor: "#FEF2F2",
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: "#FECACA",
    marginBottom: 16,
  },

  errorBoxDark: {
    backgroundColor: "#450A0A",
    borderColor: "#7F1D1D",
  },

  errorTitle: {
    fontSize: 17,
    color: COLORS.red,
    fontWeight: "900",
    marginBottom: 6,
  },

  errorTitleDark: {
    color: "#FCA5A5",
  },

  errorText: {
    color: "#991B1B",
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600",
  },

  errorTextDark: {
    color: "#FECACA",
  },

  retryButton: {
    marginTop: 14,
    minHeight: 46,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.red,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },

  retryText: {
    color: COLORS.red,
    fontWeight: "900",
    fontSize: 14,
  },

  heroCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 28,
    padding: 24,
    marginBottom: 18,
    minHeight: 170,
    overflow: "hidden",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 5,
  },

  heroCardDark: {
    backgroundColor: "#1E293B",
    shadowOpacity: 0,
  },

  heroSmallText: {
    color: "#E0F2FE",
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 12,
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 28,
    lineHeight: 35,
    fontWeight: "900",
    maxWidth: "75%",
  },

  heroDescription: {
    color: "#EFF6FF",
    fontSize: 15,
    lineHeight: 22,
    fontWeight: "600",
    marginTop: 12,
    maxWidth: "75%",
  },

  heroIcon: {
    position: "absolute",
    right: -4,
    bottom: 12,
    opacity: 0.22,
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginHorizontal: -6,
    marginBottom: 10,
  },

  statCardWrapper: {
    width: "50%",
    paddingHorizontal: 6,
    marginBottom: 12,
  },

  statCard: {
    backgroundColor: COLORS.card,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    minHeight: 96,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.055,
    shadowRadius: 12,
    elevation: 3,
  },

  statCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    shadowOpacity: 0,
  },

  statIconBox: {
    width: 56,
    height: 56,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  statValue: {
    fontSize: 29,
    color: COLORS.text,
    fontWeight: "900",
    lineHeight: 34,
  },

  statValueDark: {
    color: COLORS.textDark,
  },

  statLabel: {
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: "700",
    marginTop: 2,
  },

  statLabelDark: {
    color: COLORS.mutedDark,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 10,
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 21,
    color: COLORS.text,
    fontWeight: "900",
  },

  sectionTitleDark: {
    color: COLORS.textDark,
  },

  seeAllText: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: "900",
  },

  deliveryCard: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 14,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.055,
    shadowRadius: 12,
    elevation: 3,
  },

  deliveryCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    shadowOpacity: 0,
  },

  deliveryTop: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  deliveryIconBox: {
    width: 58,
    height: 58,
    borderRadius: 19,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  deliveryContent: {
    flex: 1,
  },

  deliveryTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 8,
  },

  deliveryTitleDark: {
    color: COLORS.textDark,
  },

  infoLine: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 5,
  },

  infoText: {
    marginLeft: 7,
    color: COLORS.muted,
    fontSize: 13.5,
    fontWeight: "700",
  },

  infoTextDark: {
    color: COLORS.mutedDark,
  },

  badgeColumn: {
    alignItems: "flex-end",
    marginLeft: 8,
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 12,
    marginBottom: 7,
    flexDirection: "row",
    alignItems: "center",
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "900",
  },

  actionRow: {
    flexDirection: "row",
    marginTop: 16,
    gap: 10,
  },

  outlineButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },

  outlineButtonDark: {
    borderColor: "#60A5FA",
  },

  primaryButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: 15,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 8,
  },

  primaryButtonDark: {
    backgroundColor: COLORS.primaryDark,
  },

  outlineButtonText: {
    color: COLORS.primary,
    fontWeight: "900",
    fontSize: 14,
  },

  outlineButtonTextDark: {
    color: "#60A5FA",
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "900",
    fontSize: 14,
  },

  recentCard: {
    backgroundColor: COLORS.card,
    borderRadius: 21,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },

  recentCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
    shadowOpacity: 0,
  },

  recentIconBox: {
    width: 54,
    height: 54,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 13,
  },

  recentMiddle: {
    flex: 1,
  },

  recentTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "900",
    marginBottom: 5,
  },

  recentTitleDark: {
    color: COLORS.textDark,
  },

  recentMeta: {
    color: COLORS.muted,
    fontSize: 12.5,
    fontWeight: "700",
    lineHeight: 18,
  },

  recentMetaDark: {
    color: COLORS.mutedDark,
  },

  recentActions: {
    alignItems: "flex-end",
    marginLeft: 8,
  },

  smallButton: {
    minWidth: 104,
    minHeight: 36,
    borderRadius: 12,
    borderWidth: 1.2,
    borderColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 6,
  },

  smallButtonDark: {
    borderColor: "#60A5FA",
  },

  smallButtonText: {
    color: COLORS.primary,
    fontSize: 12.5,
    fontWeight: "900",
  },

  smallButtonTextDark: {
    color: "#60A5FA",
  },

  emptyCard: {
    backgroundColor: COLORS.card,
    borderRadius: 22,
    padding: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    marginBottom: 14,
  },

  emptyCardDark: {
    backgroundColor: COLORS.cardDark,
    borderColor: COLORS.borderDark,
  },

  emptyText: {
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 10,
    lineHeight: 20,
  },

  emptyTextDark: {
    color: COLORS.mutedDark,
  },
});

export default styles;