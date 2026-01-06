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
    <View className="flex-1 bg-background px-6 pt-16">
      {/* HEADER */}
      <View className="items-center mb-10">
        <View className="w-24 h-24 rounded-full bg-white/[0.05] border border-white/[0.08] items-center justify-center mb-4">
          <Text className="text-3xl text-[#4ACB8A] font-bold font-titleFont">
            {user?.name?.charAt(0).toUpperCase() ?? "U"}
          </Text>
        </View>

        <Text className="text-white text-xl font-titleFont">
          {user?.name ?? "User"}
        </Text>

        <Text className="text-white/60 text-sm font-secondFont mt-1">
          {user?.email}
        </Text>
      </View>

      {/* INFO CARD */}
      <View className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5 mb-6">
        <Text className="text-white text-base font-semibold font-secondFont mb-4">
          Account Information
        </Text>

        <View className="flex-row justify-between mb-3">
          <Text className="text-white/60 font-secondFont">Status</Text>
          <Text className="text-[#4ACB8A] font-secondFont">Active</Text>
        </View>

        <View className="h-[1px] bg-white/[0.08] my-3" />

        <View className="flex-row justify-between">
          <Text className="text-white/60 font-secondFont">Plan</Text>
          <Text className="text-white font-secondFont">Free</Text>
        </View>
      </View>

      {/* SETTINGS CARD */}
      <View className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5 mb-6">
        <Text className="text-white text-base font-semibold font-secondFont mb-4">
          Settings
        </Text>

        <Pressable className="flex-row justify-between items-center py-3">
          <Text className="text-white/80 font-secondFont">Notifications</Text>
          <Text className="text-white/40 font-secondFont">›</Text>
        </Pressable>

        <View className="h-[1px] bg-white/[0.08] my-2" />

        <Pressable className="flex-row justify-between items-center py-3">
          <Text className="text-white/80 font-secondFont">Privacy</Text>
          <Text className="text-white/40 font-secondFont">›</Text>
        </Pressable>
      </View>

      {/* SIGN OUT */}
      <View className="mt-auto pb-10">
        <Pressable
          onPress={handleLogout}
          className="bg-red-500/20 border border-red-500/30 py-4 rounded-xl"
        >
          <Text className="text-center text-red-400 font-semibold text-base font-secondFont">
            Sign out
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
