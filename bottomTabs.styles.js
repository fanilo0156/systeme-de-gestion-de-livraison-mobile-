import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    minHeight: 94,
    paddingTop: 10,
    paddingBottom: 26,
    paddingHorizontal: 10,
    borderTopWidth: 1,
    borderTopColor: "#E2E8F0",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.07,
    shadowRadius: 18,
    elevation: 16,
  },

  containerDark: {
    backgroundColor: "#0F172A",
    borderTopColor: "#1E293B",
  },

  item: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 18,
    paddingVertical: 6,
  },

  activeItem: {
    backgroundColor: "#EFF6FF",
  },

  activeItemDark: {
    backgroundColor: "#1E293B",
  },

  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 3,
  },

  activeIconCircle: {
    backgroundColor: "#3B82F6",
  },

  label: {
    fontSize: 11,
    fontWeight: "800",
    color: "#64748B",
  },

  activeLabel: {
    color: "#3B82F6",
  },

  labelDark: {
    color: "#CBD5E1",
  },
});

export default styles;