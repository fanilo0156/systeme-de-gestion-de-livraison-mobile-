import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  pageDark: {
    backgroundColor: "#020617",
  },

  listContent: {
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

  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },

  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 21,
    padding: 14,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    minHeight: 104,
    justifyContent: "center",
  },

  statCardDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
  },

  statIconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  statValue: {
    fontSize: 26,
    fontWeight: "900",
    color: "#0F172A",
  },

  statValueDark: {
    color: "#F8FAFC",
  },

  statLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#64748B",
  },

  statLabelDark: {
    color: "#CBD5E1",
  },

  searchBox: {
    minHeight: 56,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  searchBoxDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
  },

  searchInput: {
    flex: 1,
    color: "#0F172A",
    fontSize: 14,
    fontWeight: "700",
    paddingVertical: 10,
    marginLeft: 10,
  },

  searchInputDark: {
    color: "#F8FAFC",
  },

  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 14,
  },

  filterButton: {
    minHeight: 43,
    paddingHorizontal: 18,
    borderRadius: 999,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  filterButtonDark: {
    backgroundColor: "#0F172A",
    borderColor: "#334155",
  },

  filterButtonActive: {
    backgroundColor: "#3B82F6",
    borderColor: "#3B82F6",
  },

  filterText: {
    color: "#0F172A",
    fontSize: 13,
    fontWeight: "900",
  },

  filterTextDark: {
    color: "#CBD5E1",
  },

  filterTextActive: {
    color: "#FFFFFF",
  },

  dateFilterBox: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 20,
    padding: 12,
    marginBottom: 16,
  },

  dateFilterBoxDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
  },

  dateFilterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  dateInput: {
    flex: 1,
    minHeight: 46,
    borderRadius: 14,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    paddingHorizontal: 12,
    color: "#0F172A",
    fontSize: 13,
    fontWeight: "800",
  },

  dateInputDark: {
    backgroundColor: "#020617",
    borderColor: "#334155",
    color: "#F8FAFC",
  },

  applyDateButton: {
    minHeight: 46,
    borderRadius: 14,
    backgroundColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 14,
  },

  applyDateText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 13,
  },

  cardDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  iconBox: {
    width: 72,
    height: 72,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  content: {
    flex: 1,
  },

  cardTitle: {
    color: "#0F172A",
    fontSize: 17,
    fontWeight: "900",
    marginBottom: 8,
  },

  cardTitleDark: {
    color: "#F8FAFC",
  },

  infoLine: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },

  infoText: {
    color: "#64748B",
    fontSize: 13.5,
    fontWeight: "700",
    marginLeft: 7,
  },

  infoTextDark: {
    color: "#CBD5E1",
  },

  badgeColumn: {
    alignItems: "flex-end",
    marginLeft: 8,
  },

  badge: {
    minHeight: 34,
    paddingHorizontal: 10,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 8,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "900",
  },

  actions: {
    flexDirection: "row",
    gap: 8,
    marginTop: 14,
  },

  secondaryAction: {
    flex: 1,
    minHeight: 44,
    borderRadius: 14,
    borderWidth: 1.3,
    borderColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 6,
  },

  secondaryActionDark: {
    borderColor: "#60A5FA",
  },

  secondaryText: {
    color: "#3B82F6",
    fontSize: 13,
    fontWeight: "900",
  },

  secondaryTextDark: {
    color: "#60A5FA",
  },

  primaryAction: {
    flex: 1,
    minHeight: 44,
    borderRadius: 14,
    backgroundColor: "#3B82F6",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 6,
  },

  confirmAction: {
    flex: 1,
    minHeight: 44,
    borderRadius: 14,
    backgroundColor: "#16A34A",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 6,
  },

  primaryText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "900",
  },

  emptyBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 26,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    alignItems: "center",
    marginTop: 20,
  },

  emptyBoxDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
  },

  emptyTitle: {
    color: "#0F172A",
    fontSize: 18,
    fontWeight: "900",
    marginTop: 12,
    marginBottom: 6,
    textAlign: "center",
  },

  emptyTitleDark: {
    color: "#F8FAFC",
  },

  emptyText: {
    color: "#64748B",
    fontSize: 14,
    lineHeight: 21,
    fontWeight: "600",
    textAlign: "center",
  },

  emptyTextDark: {
    color: "#CBD5E1",
  },
});

export default styles;