import {
  View,
  Text,
  Pressable,
  Image,
  Animated,
  StatusBar,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";

const { width } = Dimensions.get("window");

export default function Welcome() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  
  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const logoScale = useRef(new Animated.Value(0.8)).current;
  const indicatorLeft = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.spring(logoScale, {
          toValue: 1,
          friction: 8,
          tension: 40,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleTabChange = (tab: "login" | "signup") => {
    setActiveTab(tab);
    Animated.spring(indicatorLeft, {
      toValue: tab === "login" ? 0 : 1,
      friction: 10,
      tension: 60,
      useNativeDriver: false,
    }).start();
  };

  const handleContinue = () => {
    if (activeTab === "login") {
      router.push("/(auth)/login");
    } else {
      router.push("/(auth)/signup");
    }
  };

  const indicatorPosition = indicatorLeft.interpolate({
    inputRange: [0, 1],
    outputRange: [4, (width - 48) / 2 + 4],
  });

  return (
    <View className="flex-1 bg-[#0D1117]">
      <StatusBar barStyle="light-content" backgroundColor="#0D1117" />
      
      {/* Main Content */}
      <View className="flex-1 items-center justify-center px-6">
        {/* Logo */}
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ scale: logoScale }],
          }}
          className="items-center"
        >
          <Image
            source={require("../../assets/images/logo.png")}
            className="w-24 h-24 mb-8"
            resizeMode="contain"
          />
          
          {/* Brand Name */}
          <Text className="text-white text-4xl font-bold tracking-tight mb-3">
            NirveonX
          </Text>
          
          {/* Tagline */}
          <Text className="text-[#8B949E] text-lg font-normal">
            One AI, <Text className="text-[#4ACB8A]">Infinite care</Text>
          </Text>
        </Animated.View>
      </View>

      {/* Bottom Section */}
      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}
        className="px-6 pb-12"
      >
        {/* Tab Toggle */}
        <View className="relative bg-[#161B22] rounded-xl p-1 flex-row mb-6">
          {/* Animated Indicator */}
          <Animated.View
            style={{
              position: "absolute",
              left: indicatorPosition,
              top: 4,
              bottom: 4,
              width: (width - 48 - 8) / 2,
              backgroundColor: "#21262D",
              borderRadius: 8,
            }}
          />
          
          {/* Login Tab */}
          <Pressable
            onPress={() => handleTabChange("login")}
            className="flex-1 py-3 items-center z-10"
          >
            <Text
              className={`text-base font-semibold ${
                activeTab === "login" ? "text-white" : "text-[#8B949E]"
              }`}
            >
              Login
            </Text>
          </Pressable>
          
          {/* Signup Tab */}
          <Pressable
            onPress={() => handleTabChange("signup")}
            className="flex-1 py-3 items-center z-10"
          >
            <Text
              className={`text-base font-semibold ${
                activeTab === "signup" ? "text-white" : "text-[#8B949E]"
              }`}
            >
              Sign up
            </Text>
          </Pressable>
        </View>

        {/* Continue Button */}
        <Pressable
          onPress={handleContinue}
          className="bg-[#4ACB8A] py-4 rounded-xl active:opacity-80"
        >
          <Text className="text-[#0D1117] text-center text-base font-semibold">
            Continue
          </Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}
