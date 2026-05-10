import { Platform, StatusBar, StyleSheet } from "react-native";

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#F8FAFC",
    paddingTop: Platform.OS === "android" ? (StatusBar.currentHeight || 0) + 4 : 0,
  },

  safeAreaDark: {
    backgroundColor: "#020617",
  },

  header: {
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 14,
    flexDirection: "row",
    alignItems: "center",
  },

  headerDark: {
    backgroundColor: "#020617",
  },

  leftZone: {
    marginRight: 14,
  },

  backButton: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },

  backButtonDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
    shadowOpacity: 0,
  },

  titleZone: {
    flex: 1,
    minWidth: 0,
  },

  subtitle: {
    fontSize: 15,
    color: "#64748B",
    fontWeight: "700",
    marginBottom: 2,
  },

  subtitleDark: {
    color: "#CBD5E1",
  },

  title: {
    fontSize: 27,
    color: "#0F172A",
    fontWeight: "900",
    lineHeight: 33,
  },

  titleDark: {
    color: "#F8FAFC",
  },

  rightZone: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 12,
  },

  iconButton: {
    width: 50,
    height: 50,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginLeft: 10,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },

  iconButtonDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
    shadowOpacity: 0,
  },

  notificationButton: {
    width: 50,
    height: 50,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginLeft: 10,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },

  notificationButtonDark: {
    backgroundColor: "#0F172A",
    borderColor: "#1E293B",
    shadowOpacity: 0,
  },

  badge: {
    position: "absolute",
    top: 6,
    right: 6,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#EF4444",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 5,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },

  badgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "900",
  },

  notificationModalOverlay: {
    flex: 1,
    backgroundColor: "rgba(15,23,42,0.45)",
    justifyContent: "flex-end",
  },

  notificationModalCard: {
    maxHeight: "78%",
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 18,
  },

  notificationModalCardDark: {
    backgroundColor: "#0F172A",
  },

  notificationModalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 18,
  },

  notificationModalTitleBox: {
    flex: 1,
    paddingRight: 12,
  },

  notificationModalTitle: {
    color: "#0F172A",
    fontSize: 22,
    fontWeight: "900",
  },

  notificationModalTitleDark: {
    color: "#F8FAFC",
  },

  notificationModalSubtitle: {
    marginTop: 4,
    color: "#64748B",
    fontSize: 15,
    fontWeight: "700",
  },

  notificationModalSubtitleDark: {
    color: "#CBD5E1",
  },

  notificationCloseButton: {
    width: 44,
    height: 44,
    borderRadius: 16,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
  },

  notificationCloseButtonDark: {
    backgroundColor: "#020617",
  },

  notificationEmptyBox: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 42,
  },

  notificationEmptyTitle: {
    marginTop: 14,
    color: "#0F172A",
    fontSize: 18,
    fontWeight: "900",
  },

  notificationEmptyTitleDark: {
    color: "#F8FAFC",
  },

  notificationEmptyText: {
    marginTop: 8,
    color: "#64748B",
    fontSize: 15,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 22,
  },

  notificationEmptyTextDark: {
    color: "#CBD5E1",
  },

  notificationItem: {
    minHeight: 78,
    borderRadius: 22,
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    padding: 14,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  notificationItemDark: {
    backgroundColor: "#020617",
    borderColor: "#1E293B",
  },

  notificationItemIconBox: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: "#DBEAFE",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  notificationItemContent: {
    flex: 1,
    minWidth: 0,
  },

  notificationItemTitle: {
    color: "#0F172A",
    fontSize: 16,
    fontWeight: "900",
  },

  notificationItemTitleDark: {
    color: "#F8FAFC",
  },

  notificationItemText: {
    marginTop: 4,
    color: "#64748B",
    fontSize: 14,
    fontWeight: "700",
  },

  notificationItemTextDark: {
    color: "#CBD5E1",
  },

  notificationClearButton: {
    minHeight: 48,
    borderRadius: 18,
    backgroundColor: "#FEE2E2",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },

  notificationClearButtonText: {
    color: "#B91C1C",
    fontSize: 15,
    fontWeight: "900",
  },
});

export default styles;