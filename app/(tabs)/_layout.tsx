import { Tabs, Redirect } from "expo-router";
import { useAuth } from "../../context/auth/AuthContext";
import { Ionicons } from "@expo/vector-icons";

export default function TabsLayout() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return null;

  if (isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#0B0F14",
          borderTopWidth: 0,
          paddingTop: 10,
          height: 70,
          paddingBottom: 10,
        },
        tabBarActiveTintColor: "#3DDC97",
        tabBarInactiveTintColor: "#7A7A7A",
        tabBarLabelStyle: {
          fontSize: 12,
        },
      }}
    >
      {/* ABOUT */}
      <Tabs.Screen
        name="about"
        options={{
          title: "About",
          tabBarIcon: ({ color }) => (
            <Ionicons name="information-circle" size={25} color={color} />
          ),
        }}
      />

      {/* PROFILE */}
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <Ionicons name="person" size={25} color={color} />
          ),
        }}
      />

      {/* SERVICES */}
      <Tabs.Screen
        name="services"
        options={{
          title: "Services",
          tabBarIcon: ({ color }) => (
            <Ionicons name="briefcase" size={25} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="profile/edit"
        options={{ href: null }}
      />

      <Tabs.Screen
        name="profile/[id]"
        options={{ href: null }}
      />
    </Tabs>
  );
}
