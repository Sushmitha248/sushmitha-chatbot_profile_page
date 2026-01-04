import { Tabs, Redirect } from "expo-router";
import { useAuth } from "../../context/auth/AuthContext";

export default function TabsLayout() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return null;

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Tabs screenOptions={{ headerShown: false }}>
      {/* tabs screens */}
    </Tabs>
  );
}
