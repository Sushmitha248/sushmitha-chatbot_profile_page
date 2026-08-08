import { View, Text, ScrollView, Pressable } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { usePersons } from "@/context/profile/ProfileContext";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function ProfileDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { persons } = usePersons();

  const user = persons.find((p) => p.id === id);

  if (!user) {
    return (
      <View className="flex-1 bg-[#0A0E14] items-center justify-center">
        <Text className="text-white">User not found</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-[#0A0E14] px-6">
      {/* Header */}
      <View className="pt-14 pb-6 flex-row items-center">
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </Pressable>
        <Text className="text-white text-2xl font-bold ml-4">
          Profile Details
        </Text>
      </View>

      {/* Avatar */}
      <View className="items-center mb-8">
        <View className="w-24 h-24 rounded-full bg-[#12171F] border-2 border-[#4ACB8A] items-center justify-center">
          <Text className="text-4xl text-[#4ACB8A] font-bold">
            {user.name.charAt(0)}
          </Text>
        </View>
        <Text className="text-white text-xl font-bold mt-4">
          {user.name}
        </Text>
        <Text className="text-[#6B7280]">{user.email}</Text>
      </View>

      {/* Details Card */}
      <View className="bg-[#12171F] border border-[#1E2530] rounded-2xl p-5">
  <Detail label="Name" value={user.name} />
  <Detail label="User ID" value={user.id} />
  <Detail label="Status" value={user.status} />
  <Detail label="Plan" value={user.plan} />
  <Detail label="Email" value={user.email} />
  <Detail label="Phone" value={user.phone} />
  <Detail label="Gender" value={user.gender} />
</View>

    </ScrollView>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <View className="mb-4">
      <Text className="text-[#9CA3AF] text-sm">{label}</Text>
      <Text className="text-white text-base font-medium">{value}</Text>
    </View>
  );
}
