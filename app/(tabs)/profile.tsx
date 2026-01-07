import { View, Text, Pressable, StatusBar, ScrollView, Image } from "react-native";
import { useRouter } from "expo-router";
import Toast from "react-native-toast-message";
import { useAuth } from "@/context/auth/AuthContext";
import { useChat } from "@/context/chat/ChatContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import Entypo from "@expo/vector-icons/Entypo";

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const { resetChatState } = useChat();

  const handleLogout = async () => {
    try {
      // Clear chat state first
      resetChatState();
      // Then logout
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

  // Get display name
  const displayName = user?.name || user?.firstName || user?.email?.split("@")[0] || "User";
  const avatarLetter = displayName.charAt(0).toUpperCase();

  return (
    <View className="flex-1 bg-[#0A0E14]">
      <StatusBar barStyle="light-content" backgroundColor="#0A0E14" />

      {/* Header */}
      <View className="pt-14 px-6 pb-4">
        <View className="flex-row items-center justify-between">
          <Pressable
            onPress={() => router.back()}
            className="w-10 h-10 rounded-full bg-[#12171F] border border-[#1E2530] items-center justify-center"
          >
            <Ionicons name="arrow-back" size={20} color="#fff" />
          </Pressable>
          <Text className="text-white text-lg font-semibold">Profile</Text>
          <View className="w-10" />
        </View>
      </View>

      <ScrollView
        className="flex-1 px-6"
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Avatar */}
        <View className="items-center py-8">
          {user?.avatarUrl ? (
            <Image
              source={{ uri: user.avatarUrl }}
              className="w-24 h-24 rounded-full border-2 border-[#4ACB8A] mb-4"
            />
          ) : (
            <View className="w-24 h-24 rounded-full bg-[#12171F] border-2 border-[#4ACB8A] items-center justify-center mb-4">
              <Text className="text-4xl text-[#4ACB8A] font-bold">
                {avatarLetter}
              </Text>
            </View>
          )}
          <Text className="text-white text-2xl font-bold mb-1">
            {displayName}
          </Text>
          <Text className="text-[#6B7280] text-sm">{user?.email}</Text>
        </View>

        {/* Account Card */}
        <View className="bg-[#12171F] border border-[#1E2530] rounded-2xl p-5 mb-5">
          <Text className="text-white text-base font-semibold mb-5">
            Account
          </Text>

          <View className="flex-row justify-between items-center mb-4">
            <View className="flex-row items-center gap-3">
              <View className="w-9 h-9 rounded-full bg-[#4ACB8A]/10 items-center justify-center">
                <Ionicons name="shield-checkmark" size={18} color="#4ACB8A" />
              </View>
              <Text className="text-[#E5E7EB]">Status</Text>
            </View>
            <Text className="text-[#4ACB8A] font-medium">Active</Text>
          </View>

          <View className="h-[1px] bg-[#1E2530] my-3" />

          <View className="flex-row justify-between items-center">
            <View className="flex-row items-center gap-3">
              <View className="w-9 h-9 rounded-full bg-[#6366F1]/10 items-center justify-center">
                <Ionicons name="diamond" size={18} color="#6366F1" />
              </View>
              <Text className="text-[#E5E7EB]">Plan</Text>
            </View>
            <View className="flex-row items-center gap-2">
              <Text className="text-white font-medium capitalize">
                {user?.plan || "Free"}
              </Text>
              {user?.plan !== "pro" && (
                <Pressable className="px-3 py-1 rounded-full bg-[#4ACB8A]">
                  <Text className="text-[#0A0E14] text-xs font-semibold">
                    Upgrade
                  </Text>
                </Pressable>
              )}
            </View>
          </View>
        </View>

        {/* Settings Card */}
        <View className="bg-[#12171F] border border-[#1E2530] rounded-2xl p-5 mb-5">
          <Text className="text-white text-base font-semibold mb-4">
            Settings
          </Text>

          <SettingsItem
            icon="notifications"
            label="Notifications"
            onPress={() => {}}
          />
          <View className="h-[1px] bg-[#1E2530] my-2" />
          <SettingsItem icon="lock-closed" label="Privacy" onPress={() => {}} />
          <View className="h-[1px] bg-[#1E2530] my-2" />
          <SettingsItem
            icon="help-circle"
            label="Help & Support"
            onPress={() => {}}
          />
        </View>

        {/* Sign Out */}
        <Pressable
          onPress={handleLogout}
          className="bg-[#EF4444]/10 border border-[#EF4444]/20 py-4 rounded-2xl mt-4"
        >
          <Text className="text-center text-[#EF4444] font-semibold text-base">
            Sign out
          </Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

function SettingsItem({
  icon,
  label,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center justify-between py-3"
    >
      <View className="flex-row items-center gap-3">
        <View className="w-9 h-9 rounded-full bg-[#1E2530] items-center justify-center">
          <Ionicons name={icon} size={18} color="#9CA3AF" />
        </View>
        <Text className="text-[#E5E7EB]">{label}</Text>
      </View>
      <Entypo name="chevron-right" size={20} color="#4B5563" />
    </Pressable>
  );
}
