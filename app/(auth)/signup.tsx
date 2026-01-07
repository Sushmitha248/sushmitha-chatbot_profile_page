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
  const slideAnim = useRef(new Animated.Value(30)).current;

  const disabled = !name || !email || !password || !confirmPassword || loading;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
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
      // error already handled via toast
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-[#0D1117]"
    >
      <StatusBar barStyle="light-content" backgroundColor="#0D1117" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header with Logo */}
        <Animated.View
          style={{ opacity: fadeAnim }}
          className="items-center pt-12 pb-6"
        >
          <Image
            source={require("../../assets/images/logo.png")}
            className="w-14 h-14"
            resizeMode="contain"
          />
        </Animated.View>

        {/* Form Card */}
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
          className="flex-1 px-6"
        >
          {/* White Card */}
          <View className="bg-white rounded-2xl p-6 shadow-lg">
            {/* Name Field */}
            <View className="mb-4">
              <Text className="text-[#0D1117] text-sm font-medium mb-2">
                Full Name
              </Text>
              <TextInput
                value={name}
                onChangeText={(text) => {
                  setName(text);
                  clearError();
                }}
                autoCapitalize="words"
                placeholder="Enter your name"
                placeholderTextColor="#9CA3AF"
                className="bg-[#F3F4F6] text-[#0D1117] px-4 py-3.5 rounded-lg text-base"
              />
            </View>

            {/* Email Field */}
            <View className="mb-4">
              <Text className="text-[#0D1117] text-sm font-medium mb-2">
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
                placeholder="Enter your email"
                placeholderTextColor="#9CA3AF"
                className="bg-[#F3F4F6] text-[#0D1117] px-4 py-3.5 rounded-lg text-base"
              />
            </View>

            {/* Password Field */}
            <View className="mb-4">
              <Text className="text-[#0D1117] text-sm font-medium mb-2">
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
                  placeholderTextColor="#9CA3AF"
                  className="bg-[#F3F4F6] text-[#0D1117] px-4 py-3.5 rounded-lg text-base pr-12"
                />
                <Pressable
                  onPress={() => setShowPassword((prev) => !prev)}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  <Entypo
                    name={showPassword ? "eye-with-line" : "eye"}
                    size={20}
                    color="#9CA3AF"
                  />
                </Pressable>
              </View>
            </View>

            {/* Confirm Password Field */}
            <View className="mb-5">
              <Text className="text-[#0D1117] text-sm font-medium mb-2">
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
                  placeholderTextColor="#9CA3AF"
                  className="bg-[#F3F4F6] text-[#0D1117] px-4 py-3.5 rounded-lg text-base pr-12"
                />
                <Pressable
                  onPress={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  <Entypo
                    name={showConfirmPassword ? "eye-with-line" : "eye"}
                    size={20}
                    color="#9CA3AF"
                  />
                </Pressable>
              </View>
            </View>

            {/* Sign Up Button */}
            <Pressable
              disabled={disabled}
              onPress={handleSignup}
              className={`py-4 rounded-lg ${
                disabled ? "bg-[#0D1117]/50" : "bg-[#0D1117]"
              }`}
              style={{ opacity: disabled ? 0.6 : 1 }}
            >
              <Text className="text-white text-center font-semibold text-base">
                {loading ? "Creating account..." : "Create account"}
              </Text>
            </Pressable>
          </View>

          {/* Login Link */}
          <View className="mt-6 pb-8">
            <Pressable onPress={() => router.push("/(auth)/login")}>
              <Text className="text-[#8B949E] text-center text-base">
                Already have an account?{" "}
                <Text className="text-[#4ACB8A] font-semibold">Sign in</Text>
              </Text>
            </Pressable>
          </View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
