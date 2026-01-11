import { View, Text, TextInput, ScrollView, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import Toast from "react-native-toast-message";
import { useCurrentUser, usePersons } from "@/context/profile/ProfileContext";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function EditProfile() {
  const router = useRouter();
  const currentUser = useCurrentUser();
  const { updatePerson } = usePersons();

  const [form, setForm] = useState({
  id: currentUser?.id || "",
  name: currentUser?.name || "",
  status: currentUser?.status || "",
  plan: currentUser?.plan || "",
  email: currentUser?.email || "",
  phone: currentUser?.phone || "",
  gender: currentUser?.gender || "",
});

  const handleChange = (key: string, value: string) => {
    setForm({ ...form, [key]: value });
  };

  const handleSave = () => {
    if (!currentUser) return;

    updatePerson(currentUser.id, form);

    Toast.show({
      type: "success",
      text1: "Profile Updated",
    });

    router.back();
  };

  return (
    <ScrollView className="flex-1 bg-[#0A0E14] px-6">
      {/* Header */}
      <View className="pt-14 pb-6 flex-row items-center">
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </Pressable>
        <Text className="text-white text-2xl font-bold ml-4">
          Edit Profile
        </Text>
      </View>

      {/* Form */}
      <Input label="User ID" value={form.id}  onChange={(v) => handleChange("id", v)}/>
      <Input label="Name" value={form.name} onChange={v => handleChange("name", v)} />
      <Input label="Status" value={form.status} onChange={v => handleChange("status", v)} />
      <Input label="Plan" value={form.plan} onChange={v => handleChange("plan", v)} />
      <Input label="Email" value={form.email} onChange={v => handleChange("email", v)} />
      <Input label="Phone" value={form.phone} onChange={v => handleChange("phone", v)} />
      <Input label="Gender" value={form.gender} onChange={v => handleChange("gender", v)} />

      <Pressable
        onPress={handleSave}
        className="bg-[#4ACB8A] py-4 rounded-2xl mt-6"
      >
        <Text className="text-center text-[#0A0E14] font-bold">
          Save Changes
        </Text>
      </Pressable>
    </ScrollView>
  );
}

function Input({
  label,
  value,
  onChange,
  editable = true,
}: {
  label: string;
  value?: string;
  onChange?: (v: string) => void;
  editable?: boolean;
}) {
  return (
    <View className="mb-4">
      <Text className="text-[#9CA3AF] mb-1">{label}</Text>
      <TextInput
        value={value}
        editable={editable}
        onChangeText={onChange}
        className={`bg-[#12171F] border border-[#1E2530] rounded-xl px-4 py-3 text-white ${
          !editable && "opacity-60"
        }`}
      />
    </View>
  );
}


