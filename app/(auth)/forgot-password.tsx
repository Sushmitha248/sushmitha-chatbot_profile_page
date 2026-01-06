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
import Toast from "react-native-toast-message";
import { useAuth } from "@/context/auth/AuthContext";

export default function ForgotPassword() {
  const router = useRouter();
  const { forgotPassword, loading, error, clearError } = useAuth();

  const [email, setEmail] = useState("");

  const disabled = !email || loading;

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
  const handleReset = async () => {
    try {
      await forgotPassword(email);
      // success toast
      Toast.show({
        type: "success",
        text1: "Reset link sent",
        text2: "Check your email to reset your password",
      });

    } catch {
      // error already handled via toast
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-background px-6"
    >
      <View className="flex-1 justify-center">
        <View className="bg-white/[0.03] border border-white/[0.08] rounded-3xl px-6 py-8">
          {/* HEADER */}
          <View className="mb-10 items-center">
            <Image
              source={require("../../assets/images/Auth-logo.png")}
              className="w-16 h-16 mb-4"
              resizeMode="contain"
            />

            <Text className="text-white text-3xl font-titleFont tracking-tight text-center mb-2">
              Reset password
            </Text>

            <Text className="text-[#a9a6a6] font-secondFont text-base text-center">
              We’ll send a reset link to your email
            </Text>
          </View>

          <View className="h-[1px] bg-white/10 mb-6 rounded-full" />

          {/* EMAIL */}
          <View className="mb-8">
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
              placeholderTextColor="rgba(255, 255, 255, 0.3)"
              className="bg-white/[0.05] text-white px-4 py-4 rounded-xl border border-white/[0.08] focus:border-[#4ACB8A]/50 font-secondFont"
            />
          </View>

          {/* RESET BUTTON */}
          <Pressable
            disabled={disabled}
            onPress={handleReset}
            className={`py-4 rounded-xl ${
              disabled ? "bg-[#4ACB8A]/40" : "bg-[#4ACB8A]"
            }`}
          >
            <Text className="text-background text-center font-semibold font-secondFont">
              {loading ? "Sending..." : "Send reset link"}
            </Text>
          </Pressable>

          {/* FOOTER */}
          <View className="mt-8 pt-6 border-t border-white/10">
            <Pressable onPress={() => router.push("../login")}>
              <Text className="text-white/60 text-center font-secondFont">
                Back to{" "}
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