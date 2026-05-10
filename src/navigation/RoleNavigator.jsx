import { ActivityIndicator, Text, View } from "react-native";

import { useAuth } from "../hooks/useAuth";
import AdminNavigator from "./AdminNavigator";
import LivreurNavigator from "./LivreurNavigator";
import AuthNavigator from "./AuthNavigator";

function normaliserRole(role) {
  return String(role || "")
    .toLowerCase()
    .trim();
}

function RoleNavigator() {
  const auth = useAuth();

  const user = auth?.user;
  const authLoading = auth?.authLoading || auth?.loadingSession || false;

  if (authLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#F8FAFC",
          padding: 20,
        }}
      >
        <ActivityIndicator size="large" color="#2563EB" />

        <Text
          style={{
            marginTop: 12,
            color: "#64748B",
            fontSize: 14,
            fontWeight: "700",
          }}
        >
          Chargement de la session...
        </Text>
      </View>
    );
  }

  if (!user) {
    return <AuthNavigator />;
  }

  const role = normaliserRole(user?.role);

  if (role === "admin") {
    return <AdminNavigator />;
  }

  if (role === "livreur") {
    return <LivreurNavigator />;
  }

  return <AuthNavigator />;
}

export default RoleNavigator;