import { Redirect } from "expo-router";
import { useAuth } from "@/context/auth/AuthContext";
import { Splash } from "@/components/Splash";

export default function Index() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <Splash />;

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  return <Redirect href="/home" />;
}
