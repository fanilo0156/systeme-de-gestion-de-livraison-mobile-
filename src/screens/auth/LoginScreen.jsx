import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useAuth } from "../../hooks/useAuth";
import styles from "../../styles/login.styles";

function LoginScreen({ navigation, route }) {
  const { login, loginLoading, authError, setAuthError } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const emailFromRegister = route?.params?.email || "";
    const successFromRegister = route?.params?.successMessage || "";

    if (emailFromRegister) {
      setEmail(emailFromRegister);
    }

    if (successFromRegister) {
      setSuccessMessage(successFromRegister);
    }
  }, [route?.params?.email, route?.params?.successMessage]);

  function validateForm() {
    if (!email.trim()) {
      return "Veuillez saisir votre adresse email.";
    }

    if (!password.trim()) {
      return "Veuillez saisir votre mot de passe.";
    }

    return "";
  }

  async function handleLogin() {
    setLocalError("");
    setSuccessMessage("");

    if (setAuthError) {
      setAuthError("");
    }

    const error = validateForm();

    if (error) {
      setLocalError(error);
      return;
    }

    const result = await login({
      email: email.trim().toLowerCase(),
      password,
      motDePasse: password,
    });

    if (result.success) {
      setSuccessMessage("Connexion réussie.");
      console.log("Connecté:", result.user);
      return;
    }

    setLocalError(result.message || "Connexion impossible.");
  }

  function goToRegister() {
    setLocalError("");
    setSuccessMessage("");

    if (setAuthError) {
      setAuthError("");
    }

    navigation.navigate("Register");
  }

  const errorMessage = localError || authError;

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.logoCircle}>
              <MaterialCommunityIcons
                name="truck-delivery-outline"
                size={42}
                color="#FFFFFF"
              />
            </View>

            <Text style={styles.appName}>Gestion Livraison</Text>

            <Text style={styles.subtitle}>
              Connectez-vous pour accéder à votre espace mobile.
            </Text>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.title}>Connexion</Text>

              <Text style={styles.description}>
                Entrez vos identifiants pour continuer.
              </Text>
            </View>

            {errorMessage ? (
              <View style={styles.errorBox}>
                <MaterialCommunityIcons
                  name="alert-circle-outline"
                  size={20}
                  color="#DC2626"
                />

                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            ) : null}

            {successMessage ? (
              <View style={styles.successBox}>
                <MaterialCommunityIcons
                  name="check-circle-outline"
                  size={20}
                  color="#16A34A"
                />

                <Text style={styles.successText}>{successMessage}</Text>
              </View>
            ) : null}

            <View style={styles.field}>
              <Text style={styles.label}>Adresse email</Text>

              <View style={styles.inputWrapper}>
                <MaterialCommunityIcons
                  name="email-outline"
                  size={21}
                  color="#64748B"
                  style={styles.inputIcon}
                />

                <TextInput
                  style={styles.input}
                  placeholder="exemple@email.com"
                  placeholderTextColor="#94A3B8"
                  value={email}
                  onChangeText={(value) => {
                    setEmail(value);
                    setLocalError("");
                    setSuccessMessage("");

                    if (setAuthError) {
                      setAuthError("");
                    }
                  }}
                  autoCapitalize="none"
                  autoCorrect={false}
                  keyboardType="email-address"
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Mot de passe</Text>

              <View style={styles.inputWrapper}>
                <MaterialCommunityIcons
                  name="lock-outline"
                  size={21}
                  color="#64748B"
                  style={styles.inputIcon}
                />

                <TextInput
                  style={styles.input}
                  placeholder="Votre mot de passe"
                  placeholderTextColor="#94A3B8"
                  value={password}
                  onChangeText={(value) => {
                    setPassword(value);
                    setLocalError("");
                    setSuccessMessage("");

                    if (setAuthError) {
                      setAuthError("");
                    }
                  }}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                />

                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() => setShowPassword((current) => !current)}
                  activeOpacity={0.75}
                >
                  <MaterialCommunityIcons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={22}
                    color="#64748B"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={[
                styles.loginButton,
                loginLoading ? styles.loginButtonDisabled : null,
              ]}
              onPress={handleLogin}
              disabled={loginLoading}
              activeOpacity={0.85}
            >
              {loginLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <MaterialCommunityIcons
                    name="login"
                    size={22}
                    color="#FFFFFF"
                  />

                  <Text style={styles.loginButtonText}>Se connecter</Text>
                </>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                marginTop: 18,
                alignItems: "center",
              }}
              onPress={goToRegister}
              activeOpacity={0.75}
            >
              <Text
                style={{
                  color: "#64748B",
                  fontSize: 14,
                  fontWeight: "700",
                  textAlign: "center",
                }}
              >
                Pas encore de compte ?{" "}
                <Text
                  style={{
                    color: "#2563EB",
                    fontWeight: "900",
                  }}
                >
                  Créer un compte
                </Text>
              </Text>
            </TouchableOpacity>

            <View style={styles.helpBox}>
              <MaterialCommunityIcons
                name="information-outline"
                size={18}
                color="#2563EB"
              />

              <Text style={styles.helpText}>
                Utilisez le compte livreur ou admin déjà enregistré dans la base
                de données.
              </Text>
            </View>
          </View>

          <Text style={styles.footerText}>
            Application mobile de gestion de livraison
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export default LoginScreen;