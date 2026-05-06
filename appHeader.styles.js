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
    top: 8,
    right: 8,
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
});

export default styles;