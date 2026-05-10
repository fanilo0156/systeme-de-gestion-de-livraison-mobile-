import api from "./axios";

/**
 * Connexion utilisateur.
 * POST /api/auth/login
 */
export async function loginApi(payload) {
  const response = await api.post("/auth/login", {
    email: payload.email,
    password: payload.password,
    motdepasse: payload.password,
  });

  return response.data;
}

/**
 * Création compte.
 * POST /api/auth/register
 */
export async function registerApi(payload) {
  const response = await api.post("/auth/register", {
    nom: payload.nom,
    prenom: payload.prenom,
    telephone: payload.telephone,
    email: payload.email,
    password: payload.password,
    motdepasse: payload.password,
    role: payload.role,
  });

  return response.data;
}