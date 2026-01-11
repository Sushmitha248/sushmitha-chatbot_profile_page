import "../global.css";
import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { useEffect } from "react";
import { AppProviders } from "../context/AppProviders";
import { PersonsProvider } from "../context/profile/ProfileContext";
import Toast from "react-native-toast-message";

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
    <PersonsProvider>
      <AppProviders>
        <Stack screenOptions={{ headerShown: false }} />
        <Toast />
      </AppProviders>
    </PersonsProvider>
  );
}