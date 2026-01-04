import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import Entypo from "@expo/vector-icons/Entypo";
import Toast from "react-native-toast-message";
import { useAuth } from "@/context/auth/AuthContext";

export default function Signup() {
  const router = useRouter();
  const { signup, loading, error, clearError } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const disabled = !name || !email || !password || loading;

  // ERROR
  useEffect(() => {
    if (error) {
      Toast.show({
        type: "error",
        text1: error,
      });
      clearError();
    }
  }, [error]);


  // HANDLER
  const handleSignup = async () => {
    try {
      await signup(name, email, password);
    } catch {
      // error already handled via toast
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-[#121520] px-6"
    >
      <View className="flex-1 justify-center">
        <View className="bg-[#1B1E2C] rounded-3xl px-6 py-8">
          {/* HEADER */}
          <View className="mb-10 items-center">
            <Image
              source={require("../../assets/images/Auth-logo.png")}
              className="w-16 h-16 mb-4"
              resizeMode="contain"
            />

            <Text className="text-white text-3xl font-titleFont tracking-tight text-center mb-2">
              Create account
            </Text>

            <Text className="text-[#a9a6a6] font-secondFont text-base text-center">
              Sign up to get started
            </Text>
          </View>

          <View className="h-[1px] bg-white/10 mb-6 rounded-full" />

          {/* NAME */}
          <View className="mb-5">
            <Text className="text-white text-[11px] tracking-widest uppercase mb-2 font-secondFont">
              Full name
            </Text>
            <TextInput
              value={name}
              onChangeText={text => {
                setName(text);
                clearError();
              }}
              placeholder="John Doe"
              placeholderTextColor="#525252"
              className="bg-[#121520] text-white px-4 py-4 rounded-xl font-secondFont"
            />
          </View>

          {/* EMAIL */}
          <View className="mb-5">
            <Text className="text-white text-[11px] tracking-widest uppercase mb-2 font-secondFont">
              Email address
            </Text>
            <TextInput
              value={email}
              onChangeText={text => {
                setEmail(text);
                clearError();
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="you@example.com"
              placeholderTextColor="#525252"
              className="bg-[#121520] text-white px-4 py-4 rounded-xl font-secondFont"
            />
          </View>

          {/* PASSWORD */}
          <View className="mb-8">
            <Text className="text-white text-[11px] tracking-widest uppercase mb-2 font-secondFont">
              Password
            </Text>

            <View className="relative">
              <TextInput
                value={password}
                onChangeText={text => {
                  setPassword(text);
                  clearError();
                }}
                secureTextEntry={!showPassword}
                placeholder="Create a password"
                placeholderTextColor="#525252"
                className="bg-[#121520] text-white px-4 py-4 rounded-xl pr-12 font-secondFont"
              />

              <Pressable
                onPress={() => setShowPassword(p => !p)}
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >
                <Entypo
                  name={showPassword ? "eye-with-line" : "eye"}
                  size={18}
                  color="#525252"
                />
              </Pressable>
            </View>
          </View>

          {/* SIGN UP BUTTON */}
          <View className="bg-black/30 rounded-xl">
            <Pressable
              disabled={disabled}
              onPress={handleSignup}
              className={`py-4 rounded-xl -translate-y-1 ${disabled ? "bg-[#4ACB8A]/40" : "bg-[#4ACB8A]"
                }`}
            >
              <Text className="text-[#121520] text-center font-semibold font-secondFont">
                {loading ? "Creating account..." : "Create account"}
              </Text>
            </Pressable>
          </View>

          {/* FOOTER */}
          <View className="mt-8 pt-6 border-t border-white/10">
            <Pressable onPress={() => router.push("../login")}>
              <Text className="text-[#a9a6a6] text-center font-secondFont">
                Already have an account?{" "}
                <Text className="text-[#4ACB8A] font-semibold">
                  Sign in
                </Text>
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
