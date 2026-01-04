import { View, ActivityIndicator } from "react-native";

export function Splash() {
  return (
    <View className="flex-1 items-center justify-center bg-[#121520]">
      <ActivityIndicator size="large" color="#4ACB8A" />
    </View>
  );
}
