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
  const slideAnim = useRef(new Animated.Value(20)).current;

  const disabled = !email || loading;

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
      className="flex-1 bg-[#0A0E14]"
    >
      <StatusBar barStyle="light-content" backgroundColor="#0A0E14" />
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Back Button */}
        <View className="px-6 pt-14">
          <Pressable
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center rounded-full bg-[#12171F] border border-[#1E2530]"
          >
            <Ionicons name="arrow-back" size={20} color="#fff" />
          </Pressable>
        </View>

        <View className="flex-1 justify-center px-6 py-10">
          {/* Card */}
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
            className="bg-[#12171F]/80 border border-[#1E2530] rounded-3xl px-6 py-8"
          >
            {!sent ? (
              <>
                {/* Header */}
                <View className="items-center mb-6">
                  <Image
                    source={require("../../assets/images/logo.png")}
                    className="w-12 h-12 mb-4"
                    resizeMode="contain"
                  />
                  <Text className="text-white text-2xl font-bold tracking-tight mb-1">
                    Forgot password?
                  </Text>
                  <Text className="text-[#6B7280] text-sm text-center">
                    Enter your email and we'll send you a reset link
                  </Text>
                </View>

                {/* Email */}
                <View className="mb-6">
                  <Text className="text-[#9CA3AF] text-xs uppercase tracking-wider mb-2 ml-1">
                    Email
                  </Text>
                  <TextInput
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    placeholder="you@example.com"
                    placeholderTextColor="#4B5563"
                    className="bg-[#0D1117] text-white px-4 py-4 rounded-xl border border-[#1E2530] text-base"
                  />
                </View>

                {/* Submit Button */}
                <Pressable
                  disabled={disabled}
                  onPress={handleSubmit}
                  className={`py-4 rounded-xl ${
                    disabled ? "bg-[#4ACB8A]/40" : "bg-[#4ACB8A]"
                  }`}
                >
                  <Text className="text-[#0A0E14] text-center font-semibold text-base">
                    {loading ? "Sending..." : "Send reset link"}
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
                  <Text className="text-white text-2xl font-bold text-center mb-2">
                    Check your email
                  </Text>
                  <Text className="text-[#6B7280] text-sm text-center mb-6">
                    We've sent a password reset link to {email}
                  </Text>
                  <Pressable
                    onPress={() => router.push("/(auth)/login")}
                    className="bg-[#4ACB8A] py-4 px-8 rounded-xl w-full"
                  >
                    <Text className="text-[#0A0E14] text-center font-semibold text-base">
                      Back to sign in
                    </Text>
                  </Pressable>
                </View>
              </>
            )}
          </Animated.View>

          {/* Footer */}
          <View className="mt-6">
            <Pressable onPress={() => router.push("/(auth)/login")}>
              <Text className="text-[#6B7280] text-center text-base">
                Remember your password?{" "}
                <Text className="text-[#4ACB8A] font-semibold">Sign in</Text>
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}