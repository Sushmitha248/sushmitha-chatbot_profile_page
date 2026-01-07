import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Image,
  Animated,
  StatusBar,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import Entypo from "@expo/vector-icons/Entypo";
import Toast from "react-native-toast-message";
import { useAuth } from "@/context/auth/AuthContext";

export default function Signup() {
  const router = useRouter();
  const { signup, loading, error, clearError } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  const disabled = !name || !email || !password || !confirmPassword || loading;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    if (error) {
      Toast.show({
        type: "error",
        text1: error,
      });
      clearError();
    }
  }, [error]);

  const handleSignup = async () => {
    if (password !== confirmPassword) {
      Toast.show({
        type: "error",
        text1: "Passwords do not match",
      });
      return;
    }

    try {
      await signup(name, email, password);
    } catch {
      // error handled via toast
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-[#0A0E14]"
    >
      <StatusBar barStyle="light-content" backgroundColor="#0A0E14" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 justify-center px-6 py-8">
          {/* Card */}
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
            className="bg-[#12171F]/80 border border-[#1E2530] rounded-3xl px-6 py-8"
          >
            {/* Header */}
            <View className="items-center mb-6">
              <Image
                source={require("../../assets/images/logo.png")}
                className="w-12 h-12 mb-4"
                resizeMode="contain"
              />
              <Text className="text-white text-2xl font-bold tracking-tight mb-1">
                Create account
              </Text>
              <Text className="text-[#6B7280] text-sm">
                Join NirveonX today
              </Text>
            </View>

            {/* Name */}
            <View className="mb-4">
              <Text className="text-[#9CA3AF] text-xs uppercase tracking-wider mb-2 ml-1">
                Full Name
              </Text>
              <TextInput
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  clearError();
                }}
                autoCapitalize="words"
                placeholder="Your name"
                placeholderTextColor="#4B5563"
                className="bg-[#0D1117] text-white px-4 py-4 rounded-xl border border-[#1E2530] text-base"
              />
            </View>

            {/* Email */}
            <View className="mb-4">
              <Text className="text-[#9CA3AF] text-xs uppercase tracking-wider mb-2 ml-1">
                Email
              </Text>
              <TextInput
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  clearError();
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                placeholder="you@example.com"
                placeholderTextColor="#4B5563"
                className="bg-[#0D1117] text-white px-4 py-4 rounded-xl border border-[#1E2530] text-base"
              />
            </View>

            {/* Password */}
            <View className="mb-4">
              <Text className="text-[#9CA3AF] text-xs uppercase tracking-wider mb-2 ml-1">
                Password
              </Text>
              <View className="relative">
                <TextInput
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    clearError();
                  }}
                  secureTextEntry={!showPassword}
                  placeholder="Create a password"
                  placeholderTextColor="#4B5563"
                  className="bg-[#0D1117] text-white px-4 py-4 rounded-xl border border-[#1E2530] text-base pr-12"
                />
                <Pressable
                  onPress={() => setShowPassword((prev) => !prev)}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  <Entypo
                    name={showPassword ? "eye-with-line" : "eye"}
                    size={20}
                    color="#6B7280"
                  />
                </Pressable>
              </View>
            </View>

            {/* Confirm Password */}
            <View className="mb-6">
              <Text className="text-[#9CA3AF] text-xs uppercase tracking-wider mb-2 ml-1">
                Confirm Password
              </Text>
              <View className="relative">
                <TextInput
                  value={confirmPassword}
                  onChangeText={(text) => {
                    setConfirmPassword(text);
                    clearError();
                  }}
                  secureTextEntry={!showConfirmPassword}
                  placeholder="Confirm your password"
                  placeholderTextColor="#4B5563"
                  className="bg-[#0D1117] text-white px-4 py-4 rounded-xl border border-[#1E2530] text-base pr-12"
                />
                <Pressable
                  onPress={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  <Entypo
                    name={showConfirmPassword ? "eye-with-line" : "eye"}
                    size={20}
                    color="#6B7280"
                  />
                </Pressable>
              </View>
            </View>

            {/* Sign Up Button */}
            <Pressable
              disabled={disabled}
              onPress={handleSignup}
              className={`py-4 rounded-xl ${
                disabled ? "bg-[#4ACB8A]/40" : "bg-[#4ACB8A]"
              }`}
            >
              <Text className="text-[#0A0E14] text-center font-semibold text-base">
                {loading ? "Creating account..." : "Create account"}
              </Text>
            </Pressable>
          </Animated.View>

          {/* Footer */}
          <View className="mt-6">
            <Pressable onPress={() => router.push("/(auth)/login")}>
              <Text className="text-[#6B7280] text-center text-base">
                Already have an account?{" "}
                <Text className="text-[#4ACB8A] font-semibold">Sign in</Text>
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
