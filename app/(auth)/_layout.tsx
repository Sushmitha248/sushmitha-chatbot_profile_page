import { Stack, Redirect } from "expo-router";
import { useAuth } from "@/context/auth/AuthContext";
import { Splash } from "@/components/Splash";

export default function AuthLayout() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <Splash />;

  if (!isAuthenticated) {
    return <Redirect href="/home" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
