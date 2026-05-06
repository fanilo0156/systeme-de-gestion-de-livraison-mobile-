import api from "./axios";

export async function loginApi(credentials) {
  const password = credentials.motDePasse || credentials.password;

  const response = await api.post("/auth/login", {
    email: credentials.email,
    motdepasse: password,
    password: password,
  });

  return response.data;
}

export async function registerApi(payload) {
  const response = await api.post("/auth/register", payload);
  return response.data;
}

export async function logoutApi() {
  return {
    success: true,
  };
}