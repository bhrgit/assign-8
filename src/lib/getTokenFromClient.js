import { authClient } from "@/lib/auth-client";

export const getTokenFromClient = async () => {
  try {
    const { data, error } = await authClient.token();
    return data?.token;
  } catch (err) {
    console.error("Error retrieving token:", err);
    return null;
  }
};