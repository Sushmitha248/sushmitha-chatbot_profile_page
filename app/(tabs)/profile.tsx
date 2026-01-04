import { View, Text, Pressable, Image } from "react-native";
import Toast from "react-native-toast-message";
import { useAuth } from "@/context/auth/AuthContext";

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();

      Toast.show({
        type: "success",
        text1: "Signed out",
        text2: "You have been logged out successfully",
      });
    } catch {
      Toast.show({
        type: "error",
        text1: "Logout failed",
      });
    }
  };

  return (
    <View className="flex-1 bg-[#121520] px-6 pt-16">
      {/* HEADER */}
      <View className="items-center mb-10">
        <View className="w-24 h-24 rounded-full bg-[#1B1E2C] items-center justify-center mb-4">
          <Text className="text-3xl text-[#4ACB8A] font-bold">
            {user?.name?.charAt(0).toUpperCase() ?? "U"}
          </Text>
        </View>

        <Text className="text-white text-xl font-titleFont">
          {user?.name ?? "User"}
        </Text>

        <Text className="text-gray-400 text-sm font-secondFont mt-1">
          {user?.email}
        </Text>
      </View>

      {/* INFO CARD */}
      <View className="bg-[#1B1E2C] rounded-2xl p-5 mb-10">
        <Text className="text-white text-base font-secondFont mb-3">
          Account
        </Text>

        <View className="flex-row justify-between mb-2">
          <Text className="text-gray-400">Status</Text>
          <Text className="text-[#4ACB8A]">Active</Text>
        </View>

        <View className="flex-row justify-between">
          <Text className="text-gray-400">Plan</Text>
          <Text className="text-white">Free</Text>
        </View>
      </View>

      {/* SIGN OUT */}
      <View className="mt-auto pb-10">
        <Pressable
          onPress={handleLogout}
          className="bg-red-500/90 py-4 rounded-xl"
        >
          <Text className="text-center text-white font-semibold text-base">
            Sign out
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
