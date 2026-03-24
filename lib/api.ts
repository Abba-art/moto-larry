// lib/api.ts
const BASE_URL = "https://moto-app-qk7f.onrender.com";

export const authApi = {
  login: async (credentials: { phone: string; password: string }) => {
    const response = await fetch(`${BASE_URL}/api/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      throw new Error("Identifiants incorrects");
    }
    return response.json();
  },

  registerClient: async (data: { phone: string; password: string; role: string }) => {
    const response = await fetch(`${BASE_URL}/api/users/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Erreur lors de l'inscription");
    }
    return response.json(); 
  },
};