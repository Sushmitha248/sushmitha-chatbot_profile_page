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

export default function Login() {
  const router = useRouter();
  const { login, loading, error, clearError } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const disabled = !email || !password || loading;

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
  const handleLogin = async () => {
    try {
      await login(email, password);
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
        {/* CARD */}
        <View className="bg-white/[0.03] border border-white/[0.08] rounded-3xl px-6 py-8">
          {/* HEADER */}
          <View className="mb-10 items-center">
            {/* LOGO */}
            <Image
              source={require("../../assets/images/Auth-logo.png")}
              className="w-16 h-16 mb-4"
              resizeMode="contain"
            />

            <Text className="text-white text-3xl font-titleFont tracking-tight text-center mb-2">
              Sign in
            </Text>

            <Text className="text-white/60 font-secondFont text-base text-center">
              Continue to your account
            </Text>
          </View>

          {/* DIVIDER */}
          <View className="h-[1px] bg-white/10 mb-6 rounded-full" />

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
              autoCorrect={false}
              placeholder="you@example.com"
              placeholderTextColor="rgba(255, 255, 255, 0.3)"
              className="bg-white/[0.05] text-white px-4 py-4 rounded-xl
                         border border-white/[0.08] focus:border-[#4ACB8A]/50
                         font-secondFont"
            />
          </View>

          {/* PASSWORD */}
          <View className="mb-4">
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
                placeholder="Enter your password"
                placeholderTextColor="rgba(255, 255, 255, 0.3)"
                className="bg-white/[0.05] text-white px-4 py-4 rounded-xl
                           border border-white/[0.08] focus:border-[#4ACB8A]/50
                           font-secondFont pr-12"
              />

              <Pressable
                onPress={() => setShowPassword(prev => !prev)}
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >
                <Entypo
                  name={showPassword ? "eye-with-line" : "eye"}
                  size={18}
                  color="rgba(255, 255, 255, 0.4)"
                />
              </Pressable>
            </View>
          </View>

          {/* FORGOT PASSWORD */}
          <Pressable
            onPress={() => router.push("../forgot-password")}
            className="mb-8"
          >
            <Text className="text-[#4ACB8A] text-right font-secondFont text-sm">
              Forgot password?
            </Text>
          </Pressable>

          {/* SIGN IN BUTTON */}
          <Pressable
            disabled={disabled}
            onPress={handleLogin}
            className={`py-4 rounded-xl ${
              disabled ? "bg-[#4ACB8A]/40" : "bg-[#4ACB8A]"
            }`}
          >
            <Text className="text-background text-center font-semibold font-secondFont text-base">
              {loading ? "Signing in..." : "Sign in"}
            </Text>
          </Pressable>

          {/* FOOTER */}
          <View className="mt-8 pt-6 border-t border-white/10">
            <Pressable onPress={() => router.push("../signup")}>
              <Text className="text-white/60 text-center font-secondFont">
                Don't have an account?{" "}
                <Text className="text-[#4ACB8A] font-semibold">
                  Create one
                </Text>
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
