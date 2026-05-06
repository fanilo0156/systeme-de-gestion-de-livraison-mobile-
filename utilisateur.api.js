import AsyncStorage from "@react-native-async-storage/async-storage";

/**
 * Maka profil utilisateur connecté.
 *
 * Fanamarihana:
 * Tsy miantso backend ity satria tsy mbola misy route:
 * GET /api/users/me
 *
 * Maka ilay user notehirizina tao amin'ny AsyncStorage rehefa login.
 */
export async function getProfilApi() {
  try {
    const savedUser = await AsyncStorage.getItem("user");

    if (!savedUser) {
      return {
        success: false,
        user: null,
        message: "Aucun profil local trouvé.",
      };
    }

    return {
      success: true,
      user: JSON.parse(savedUser),
    };
  } catch (error) {
    return {
      success: false,
      user: null,
      message: "Impossible de charger le profil local.",
    };
  }
}

/**
 * Mitahiry profil utilisateur local.
 *
 * Ampiasaina rehefa vita login:
 * await saveProfilLocal(data.user);
 */
export async function saveProfilLocal(user) {
  try {
    if (!user) {
      return {
        success: false,
        user: null,
        message: "Utilisateur invalide.",
      };
    }

    await AsyncStorage.setItem("user", JSON.stringify(user));

    return {
      success: true,
      user,
    };
  } catch (error) {
    return {
      success: false,
      user: null,
      message: "Impossible d'enregistrer le profil local.",
    };
  }
}

/**
 * Maka utilisateur iray par ID avy amin'ny profil local.
 *
 * Satria tsy mbola mampiasa route backend:
 * GET /api/users/:id
 *
 * Raha mitovy amin'ilay user connecté ilay ID dia averina ilay profil.
 */
export async function getUtilisateurByIdApi(idUtilisateur) {
  try {
    const savedUser = await AsyncStorage.getItem("user");

    if (!savedUser) {
      return {
        success: false,
        user: null,
        message: "Aucun utilisateur local trouvé.",
      };
    }

    const user = JSON.parse(savedUser);

    const userId =
      user?.idutilisateur ??
      user?.idUtilisateur ??
      user?.id_utilisateur ??
      user?.id ??
      "";

    if (String(userId) !== String(idUtilisateur)) {
      return {
        success: false,
        user: null,
        message: "Utilisateur introuvable localement.",
      };
    }

    return {
      success: true,
      user,
    };
  } catch (error) {
    return {
      success: false,
      user: null,
      message: "Impossible de charger l'utilisateur local.",
    };
  }
}

/**
 * Modifier profil utilisateur connecté localement.
 *
 * Tsy mandefa any backend ity satria tsy mbola misy:
 * PUT /api/users/me
 *
 * Manavao fotsiny ny user ao amin'ny AsyncStorage.
 */
export async function updateProfilApi(payload) {
  try {
    const savedUser = await AsyncStorage.getItem("user");

    if (!savedUser) {
      return {
        success: false,
        user: null,
        message: "Aucun profil local à modifier.",
      };
    }

    const currentUser = JSON.parse(savedUser);

    const updatedUser = {
      ...currentUser,
      ...payload,
    };

    await AsyncStorage.setItem("user", JSON.stringify(updatedUser));

    return {
      success: true,
      user: updatedUser,
      message: "Profil mis à jour localement.",
    };
  } catch (error) {
    return {
      success: false,
      user: null,
      message: "Impossible de modifier le profil local.",
    };
  }
}

/**
 * Manadio profil local rehefa logout.
 */
export async function clearProfilLocal() {
  try {
    await AsyncStorage.removeItem("user");

    return {
      success: true,
      message: "Profil local supprimé.",
    };
  } catch (error) {
    return {
      success: false,
      message: "Impossible de supprimer le profil local.",
    };
  }
}