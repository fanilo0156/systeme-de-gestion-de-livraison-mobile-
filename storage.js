import AsyncStorage from "@react-native-async-storage/async-storage";

const TOKEN_KEY = "token";
const USER_KEY = "user";

export async function saveToken(token) {
  if (!token) return false;

  await AsyncStorage.setItem(TOKEN_KEY, token);
  return true;
}

export async function getToken() {
  return await AsyncStorage.getItem(TOKEN_KEY);
}

export async function removeToken() {
  await AsyncStorage.removeItem(TOKEN_KEY);
}

export async function saveUser(user) {
  if (!user) return false;

  await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
  return true;
}

export async function getUser() {
  const savedUser = await AsyncStorage.getItem(USER_KEY);

  if (!savedUser) {
    return null;
  }

  try {
    return JSON.parse(savedUser);
  } catch (error) {
    await AsyncStorage.removeItem(USER_KEY);
    return null;
  }
}

export async function removeUser() {
  await AsyncStorage.removeItem(USER_KEY);
}

export async function saveAuthSession({ token, user }) {
  if (token) {
    await saveToken(token);
  }

  if (user) {
    await saveUser(user);
  }

  return true;
}

export async function clearAuthStorage() {
  await AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY]);
}