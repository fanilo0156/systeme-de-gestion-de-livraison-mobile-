import { NavigationContainer } from "@react-navigation/native";
import {
  ActivityIndicator,
  SafeAreaView,
  Text,
  View,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useAuth } from "../hooks/useAuth";
import AuthNavigator from "./AuthNavigator";
import RoleNavigator from "./RoleNavigator";
import styles from "../styles/rootNavigator.styles";

function LoadingSessionScreen() {
  return (
    <SafeAreaView style={styles.loadingContainer}>
      <View style={styles.loadingCard}>
        <MaterialCommunityIcons
          name="truck-delivery-outline"
          size={48}
          color="#2563EB"
        />

        <ActivityIndicator
          size="large"
          color="#2563EB"
          style={styles.loader}
        />

        <Text style={styles.loadingTitle}>Chargement</Text>
        <Text style={styles.loadingText}>Vérification de votre session...</Text>
      </View>
    </SafeAreaView>
  );
}

function RootNavigator() {
  const { isAuthenticated, loadingSession } = useAuth();

  return (
    <NavigationContainer>
      {loadingSession ? (
        <LoadingSessionScreen />
      ) : isAuthenticated ? (
        <RoleNavigator />
      ) : (
        <AuthNavigator />
      )}
    </NavigationContainer>
  );
}

export default RootNavigator;