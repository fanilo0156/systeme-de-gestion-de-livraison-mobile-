import { useState } from "react";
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

import { registerApi } from "../../api/auth.api";
import styles from "../../styles/register.styles";

const ROLES = [
  {
    value: "livreur",
    label: "Livreur",
    description: "Compte mobile livreur",
    icon: "truck-delivery-outline",
  },
  {
    value: "admin",
    label: "Admin",
    description: "Compte administrateur",
    icon: "shield-account-outline",
  },
];

function RegisterScreen({ navigation }) {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [role, setRole] = useState("livreur");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState("");
  const [succes, setSucces] = useState("");

  function clearMessages() {
    setErreur("");
    setSucces("");
  }

  function validateForm() {
    const cleanNom = nom.trim();
    const cleanPrenom = prenom.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanTelephone = telephone.trim();

    if (!cleanNom) return "Veuillez entrer votre nom.";
    if (!cleanPrenom) return "Veuillez entrer votre prénom.";
    if (!cleanEmail) return "Veuillez entrer votre email.";
    if (!cleanEmail.includes("@")) return "Veuillez entrer un email valide.";
    if (!cleanTelephone) return "Veuillez entrer votre téléphone.";
    if (!role) return "Veuillez choisir un rôle.";
    if (!password) return "Veuillez entrer un mot de passe.";
    if (password.length < 6) {
      return "Le mot de passe doit contenir au moins 6 caractères.";
    }
    if (password !== confirmPassword) {
      return "Les mots de passe ne correspondent pas.";
    }

    return "";
  }

  async function handleRegister() {
    try {
      clearMessages();

      const validationError = validateForm();

      if (validationError) {
        setErreur(validationError);
        return;
      }

      setLoading(true);

      const payload = {
        nom: nom.trim(),
        prenom: prenom.trim(),
        email: email.trim().toLowerCase(),
        telephone: telephone.trim(),
        password,
        role,
      };

      await registerApi(payload);

      setSucces("Compte créé avec succès. Vous pouvez maintenant vous connecter.");

      setTimeout(() => {
        navigation.navigate("Login", {
          email: payload.email,
          successMessage:
            "Compte créé avec succès. Connectez-vous avec vos identifiants.",
        });
      }, 800);
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Impossible de créer le compte.";

      setErreur(message);
    } finally {
      setLoading(false);
    }
  }

  function renderRoleOption(item) {
    const active = role === item.value;

    return (
      <TouchableOpacity
        key={item.value}
        style={[styles.roleOption, active ? styles.roleOptionActive : null]}
        onPress={() => {
          setRole(item.value);
          clearMessages();
        }}
        activeOpacity={0.82}
      >
        <View
          style={[
            styles.roleIconBox,
            active ? styles.roleIconBoxActive : null,
          ]}
        >
          <MaterialCommunityIcons
            name={item.icon}
            size={24}
            color={active ? "#FFFFFF" : "#2563EB"}
          />
        </View>

        <View style={styles.roleContent}>
          <Text
            style={[
              styles.roleTitle,
              active ? styles.roleTitleActive : null,
            ]}
          >
            {item.label}
          </Text>

          <Text
            style={[
              styles.roleDescription,
              active ? styles.roleDescriptionActive : null,
            ]}
          >
            {item.description}
          </Text>
        </View>

        {active ? (
          <MaterialCommunityIcons
            name="check-circle"
            size={22}
            color="#2563EB"
          />
        ) : (
          <MaterialCommunityIcons
            name="circle-outline"
            size={22}
            color="#94A3B8"
          />
        )}
      </TouchableOpacity>
    );
  }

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
              Créez votre compte pour accéder à l’application.
            </Text>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.title}>Créer un compte</Text>

              <Text style={styles.description}>
                Remplissez les informations nécessaires pour créer votre compte.
              </Text>
            </View>

            {erreur ? (
              <View style={[styles.messageBox, styles.errorBox]}>
                <MaterialCommunityIcons
                  name="alert-circle-outline"
                  size={22}
                  color="#DC2626"
                />
                <Text style={styles.errorText}>{erreur}</Text>
              </View>
            ) : null}

            {succes ? (
              <View style={[styles.messageBox, styles.successBox]}>
                <MaterialCommunityIcons
                  name="check-circle-outline"
                  size={22}
                  color="#16A34A"
                />
                <Text style={styles.successText}>{succes}</Text>
              </View>
            ) : null}

            <View style={styles.field}>
              <Text style={styles.label}>Nom</Text>

              <View style={styles.inputWrapper}>
                <MaterialCommunityIcons
                  name="account-outline"
                  size={22}
                  color="#64748B"
                  style={styles.inputIcon}
                />

                <TextInput
                  style={styles.input}
                  placeholder="Votre nom"
                  placeholderTextColor="#94A3B8"
                  value={nom}
                  onChangeText={(value) => {
                    setNom(value);
                    clearMessages();
                  }}
                  autoCapitalize="words"
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Prénom</Text>

              <View style={styles.inputWrapper}>
                <MaterialCommunityIcons
                  name="account-outline"
                  size={22}
                  color="#64748B"
                  style={styles.inputIcon}
                />

                <TextInput
                  style={styles.input}
                  placeholder="Votre prénom"
                  placeholderTextColor="#94A3B8"
                  value={prenom}
                  onChangeText={(value) => {
                    setPrenom(value);
                    clearMessages();
                  }}
                  autoCapitalize="words"
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Email</Text>

              <View style={styles.inputWrapper}>
                <MaterialCommunityIcons
                  name="email-outline"
                  size={22}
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
                    clearMessages();
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Téléphone</Text>

              <View style={styles.inputWrapper}>
                <MaterialCommunityIcons
                  name="phone-outline"
                  size={22}
                  color="#64748B"
                  style={styles.inputIcon}
                />

                <TextInput
                  style={styles.input}
                  placeholder="0340000000"
                  placeholderTextColor="#94A3B8"
                  value={telephone}
                  onChangeText={(value) => {
                    setTelephone(value);
                    clearMessages();
                  }}
                  keyboardType="phone-pad"
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Rôle</Text>

              <View style={styles.roleList}>
                {ROLES.map((item) => renderRoleOption(item))}
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Mot de passe</Text>

              <View style={styles.inputWrapper}>
                <MaterialCommunityIcons
                  name="lock-outline"
                  size={22}
                  color="#64748B"
                  style={styles.inputIcon}
                />

                <TextInput
                  style={styles.input}
                  placeholder="Minimum 6 caractères"
                  placeholderTextColor="#94A3B8"
                  value={password}
                  onChangeText={(value) => {
                    setPassword(value);
                    clearMessages();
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

            <View style={styles.field}>
              <Text style={styles.label}>Confirmer le mot de passe</Text>

              <View style={styles.inputWrapper}>
                <MaterialCommunityIcons
                  name="lock-check-outline"
                  size={22}
                  color="#64748B"
                  style={styles.inputIcon}
                />

                <TextInput
                  style={styles.input}
                  placeholder="Retapez le mot de passe"
                  placeholderTextColor="#94A3B8"
                  value={confirmPassword}
                  onChangeText={(value) => {
                    setConfirmPassword(value);
                    clearMessages();
                  }}
                  secureTextEntry={!showConfirmPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                />

                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() =>
                    setShowConfirmPassword((current) => !current)
                  }
                  activeOpacity={0.75}
                >
                  <MaterialCommunityIcons
                    name={
                      showConfirmPassword ? "eye-off-outline" : "eye-outline"
                    }
                    size={22}
                    color="#64748B"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={[
                styles.registerButton,
                loading ? styles.registerButtonDisabled : null,
              ]}
              onPress={handleRegister}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <MaterialCommunityIcons
                    name="account-plus-outline"
                    size={22}
                    color="#FFFFFF"
                  />

                  <Text style={styles.registerButtonText}>
                    Créer mon compte
                  </Text>
                </>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.loginLinkBox}
              onPress={() => navigation.navigate("Login")}
              activeOpacity={0.75}
            >
              <Text style={styles.loginLinkText}>
                Déjà un compte ?{" "}
                <Text style={styles.loginLinkStrong}>Se connecter</Text>
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.footerText}>
            Application mobile — Gestion de livraison
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

export default RegisterScreen;