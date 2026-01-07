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
import Ionicons from "@expo/vector-icons/Ionicons";
import Toast from "react-native-toast-message";
import { authApi } from "@/services/auth/auth.api";

export default function ForgotPassword() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  const disabled = !email || loading;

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

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await authApi.forgotPassword(email);
      setSent(true);
      Toast.show({
        type: "success",
        text1: "Reset link sent",
        text2: "Check your email for instructions",
      });
    } catch (err: any) {
      Toast.show({
        type: "error",
        text1: err.message || "Failed to send reset link",
      });
    } finally {
      setLoading(false);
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
        {/* Back Button */}
        <Animated.View 
          style={{ opacity: fadeAnim }}
          className="px-6 pt-14"
        >
          <Pressable
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center rounded-full bg-[#161B22]"
          >
            <Ionicons name="arrow-back" size={20} color="#fff" />
          </Pressable>
        </Animated.View>

        {/* Header with Logo */}
        <Animated.View
          style={{ opacity: fadeAnim }}
          className="items-center pt-8 pb-6"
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
            {!sent ? (
              <>
                {/* Title */}
                <Text className="text-[#0D1117] text-xl font-bold text-center mb-2">
                  Forgot Password?
                </Text>
                <Text className="text-[#6B7280] text-sm text-center mb-6">
                  Enter your email and we'll send you a reset link
                </Text>

                {/* Email Field */}
                <View className="mb-5">
                  <Text className="text-[#0D1117] text-sm font-medium mb-2">
                    Email
                  </Text>
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    placeholder="Enter your email"
                    placeholderTextColor="#9CA3AF"
                    className="bg-[#F3F4F6] text-[#0D1117] px-4 py-3.5 rounded-lg text-base"
                  />
                </View>

                {/* Submit Button */}
                <Pressable
                  disabled={disabled}
                  onPress={handleSubmit}
                  className={`py-4 rounded-lg ${
                    disabled ? "bg-[#0D1117]/50" : "bg-[#0D1117]"
                  }`}
                  style={{ opacity: disabled ? 0.6 : 1 }}
                >
                  <Text className="text-white text-center font-semibold text-base">
                    {loading ? "Sending..." : "Send Reset Link"}
                  </Text>
                </Pressable>
              </>
            ) : (
              <>
                {/* Success State */}
                <View className="items-center py-4">
                  <View className="w-16 h-16 rounded-full bg-[#4ACB8A]/20 items-center justify-center mb-4">
                    <Ionicons name="checkmark" size={32} color="#4ACB8A" />
                  </View>
                  <Text className="text-[#0D1117] text-xl font-bold text-center mb-2">
                    Check Your Email
                  </Text>
                  <Text className="text-[#6B7280] text-sm text-center mb-6">
                    We've sent a password reset link to {email}
                  </Text>
                  <Pressable
                    onPress={() => router.push("/(auth)/login")}
                    className="bg-[#0D1117] py-4 px-8 rounded-lg w-full"
                  >
                    <Text className="text-white text-center font-semibold text-base">
                      Back to Login
                    </Text>
                  </Pressable>
                </View>
              </>
            )}
          </View>

          {/* Login Link */}
          <View className="mt-6 pb-8">
            <Pressable onPress={() => router.push("/(auth)/login")}>
              <Text className="text-[#8B949E] text-center text-base">
                Remember your password?{" "}
                <Text className="text-[#4ACB8A] font-semibold">Sign in</Text>
              </Text>
            </Pressable>
          </View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}