import api from "./axios";

/**
 * Profil utilisateur connecté.
 *
 * Backend-nao mbola tsy manana:
 * GET /api/users/me
 *
 * Noho izany dia tsy ampiasaina aloha ity raha tsy ampiantsika backend any aoriana.
 */
export async function getProfilApi() {
  throw new Error("Route /users/me tsy mbola existe amin'ny backend.");
}

/**
 * Maka utilisateur par ID raha ilaina any aoriana.
 */
export async function getUtilisateurByIdApi(idUtilisateur) {
  if (!idUtilisateur) {
    throw new Error("ID utilisateur manquant.");
  }

  const response = await api.get(`/users/${idUtilisateur}`);
  return response.data;
}

/**
 * ADMIN - Maka liste livreurs rehetra.
 *
 * Raha backend mounted toy izao:
 * app.use("/api/users", userRoutes)
 *
 * Dia route finale:
 * GET /api/users/livreurs
 */
export async function getLivreursApi() {
  const response = await api.get("/livreurs");
  return response.data;
}

/**
 * ADMIN - Maka livreurs disponibles.
 *
 * Route finale:
 * GET /api/users/livreurs/disponibles
 */
export async function getLivreursDisponiblesApi() {
  const response = await api.get("/livreurs/disponibles");
  return response.data;
}