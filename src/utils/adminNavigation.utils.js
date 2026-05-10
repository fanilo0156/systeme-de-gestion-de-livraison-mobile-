export function getAdminTabIconName(routeName, focused) {
  if (routeName === "AdminDashboard") {
    return focused ? "view-dashboard" : "view-dashboard-outline";
  }

  if (routeName === "AdminLivraisons") {
    return focused ? "truck-delivery" : "truck-delivery-outline";
  }

  if (routeName === "AdminCreateLivraison") {
    return focused ? "plus-circle" : "plus-circle-outline";
  }

  if (routeName === "AdminHistorique") {
    return "history";
  }

  if (routeName === "AdminGestionLivreur") {
    return focused ? "account-group" : "account-group-outline";
  }

  return "view-dashboard-outline";
}