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

export default function Login() {
  const router = useRouter();
  const { login, loading, error, clearError } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  const disabled = !email || !password || loading;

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

  const handleLogin = async () => {
    try {
      await login(email, password);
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
        <View className="flex-1 justify-center px-6 py-10">
          {/* Card */}
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
            className="bg-[#12171F]/80 border border-[#1E2530] rounded-3xl px-6 py-8"
          >
            {/* Header */}
            <View className="items-center mb-8">
              <Image
                source={require("../../assets/images/logo.png")}
                className="w-14 h-14 mb-5"
                resizeMode="contain"
              />
              <Text className="text-white text-2xl font-bold tracking-tight mb-1">
                Welcome back
              </Text>
              <Text className="text-[#6B7280] text-sm">
                Sign in to continue to NirveonX
              </Text>
            </View>

            {/* Email */}
            <View className="mb-5">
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
                  placeholder="Enter your password"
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

            {/* Forgot Password */}
            <Pressable
              onPress={() => router.push("/(auth)/forgot-password")}
              className="mb-6"
            >
              <Text className="text-[#4ACB8A] text-sm text-right">
                Forgot password?
              </Text>
            </Pressable>

            {/* Google OAuth */}
            <Pressable
              onPress={async () => {
                 // For now, just open the web auth. 
                 // Ideally, this should be a deep link flow.
                 const backendUrl = "https://api.nirveonx.com"; // Hardcoded for safety or use API constant
                 import("expo-web-browser").then((Browser) => {
                    Browser.openBrowserAsync(`${backendUrl}/auth/google`);
                 });
              }}
              className="mb-4 flex-row items-center justify-center space-x-3 bg-white py-4 rounded-xl border border-gray-200"
            >
              <Image
                source={require("../../assets/images/google.png")}
                className="w-5 h-5"
                resizeMode="contain"
              />
              <Text className="text-black font-semibold text-base">
                Continue with Google
              </Text>
            </Pressable>

            {/* Sign In Button */}
            <Pressable
              disabled={disabled}
              onPress={handleLogin}
              className={`py-4 rounded-xl ${
                disabled ? "bg-[#4ACB8A]/40" : "bg-[#4ACB8A]"
              }`}
            >
              <Text className="text-[#0A0E14] text-center font-semibold text-base">
                {loading ? "Signing in..." : "Sign in"}
              </Text>
            </Pressable>
          </Animated.View>

          {/* Footer */}
          <View className="mt-8">
            <Pressable onPress={() => router.push("/(auth)/signup")}>
              <Text className="text-[#6B7280] text-center text-base">
                Don't have an account?{" "}
                <Text className="text-[#4ACB8A] font-semibold">Sign up</Text>
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
