import api from "./axios";

export async function getProduitsApi() {
  const response = await api.get("/produits");
  return response.data;
}