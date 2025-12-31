import "../global.css";
import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { useEffect } from "react";

export default function RootLayout() {
  const [loaded, error] = useFonts({
    JejuMyeongjo: require("../assets/fonts/JejuMyeongjo-Regular.ttf"),
    Inter: require("../assets/fonts/Inter_28pt-SemiBold.ttf"),
  });

  useEffect(() => {
    if (error) {
      console.error("Error loading fonts", error);
    }
  }, [error]);

  if (!loaded) return null;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* ENTRY */}
      <Stack.Screen name="index" />

      {/* AUTH FLOW */}
      <Stack.Screen name="(auth)" />

      {/* MAIN APP */}
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
