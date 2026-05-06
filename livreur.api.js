import api from "./axios";

/**
 * Pour admin mobile plus tard:
 * Maka liste livreurs rehetra.
 */
export async function getLivreursApi() {
  const response = await api.get("/livreurs");
  return response.data;
}

/**
 * Pour admin mobile plus tard:
 * Maka livreurs disponibles.
 */
export async function getLivreursDisponiblesApi() {
  const response = await api.get("/livreurs/disponibles");
  return response.data;
}

/**
 * Maka détail livreur iray raha ilaina.
 */
export async function getLivreurDetailApi(idLivreur) {
  const response = await api.get(`/livreurs/${idLivreur}`);
  return response.data;
}