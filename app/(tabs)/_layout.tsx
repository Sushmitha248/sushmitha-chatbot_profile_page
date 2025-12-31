import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
    >
      {/* <Tabs.Screen name="home" />
      <Tabs.Screen name="chat" />
      <Tabs.Screen name="services" />
      <Tabs.Screen name="profile" /> */}
    </Tabs>
  );
}
