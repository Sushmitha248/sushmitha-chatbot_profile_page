import {
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  Animated,
  Easing,
  Keyboard,
  Dimensions,
  ScrollView,
  StatusBar,
} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useEffect, useRef, useState } from "react";
import { useKeyboard } from "../hooks/useKeyboard";
import { ChatSidebar } from "../components/sidebar/ChatSidebar";
import { useRouter } from "expo-router";
import { useChat } from "@/context/chat/ChatContext";

const { width, height } = Dimensions.get("window");
const SIDEBAR_WIDTH = width * 0.78;
const CONTENT_SHIFT = SIDEBAR_WIDTH * 0.25;

const HomeScreen = () => {
  const [message, setMessage] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Keyboard
  const keyboardHeight = useKeyboard();

  // Navigation & Chat
  const router = useRouter();
  const { createChat } = useChat();

  // Animations
  const inputTranslateY = useRef(new Animated.Value(0)).current;
  const heroOpacity = useRef(new Animated.Value(0)).current;
  const heroTranslateY = useRef(new Animated.Value(30)).current;
  const sidebarX = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;
  const overlayOpacity = useRef(new Animated.Value(0)).current;
  const contentX = useRef(new Animated.Value(0)).current;

  // Hero animation on mount
  useEffect(() => {
    Animated.parallel([
      Animated.timing(heroOpacity, {
        toValue: 1,
        duration: 800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(heroTranslateY, {
        toValue: 0,
        duration: 800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    Animated.timing(inputTranslateY, {
      toValue: -keyboardHeight,
      duration: 220,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [keyboardHeight]);

  // Sidebar handlers
  const openSidebar = () => {
    setSidebarOpen(true);
    Animated.parallel([
      Animated.timing(sidebarX, {
        toValue: 0,
        duration: 280,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(contentX, {
        toValue: CONTENT_SHIFT,
        duration: 280,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(overlayOpacity, {
        toValue: 0.6,
        duration: 280,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const closeSidebar = () => {
    Animated.parallel([
      Animated.timing(sidebarX, {
        toValue: -SIDEBAR_WIDTH,
        duration: 240,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(contentX, {
        toValue: 0,
        duration: 240,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(overlayOpacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => setSidebarOpen(false));
  };

  return (
    <View className="flex-1 bg-[#0A0E14]">
      <StatusBar barStyle="light-content" backgroundColor="#0A0E14" />

      {/* Sidebar */}
      <ChatSidebar
        sidebarX={sidebarX}
        width={SIDEBAR_WIDTH}
        closeSidebar={closeSidebar}
      />

      {/* Main Content */}
      <Animated.View
        style={{ transform: [{ translateX: contentX }] }}
        className="flex-1 pt-14"
      >
        {/* Header */}
        <View className="px-5 pb-5">
          <View className="flex-row justify-between items-center">
            <Pressable onPress={openSidebar} className="p-1">
              <MaterialCommunityIcons name="menu" size={26} color="#fff" />
            </Pressable>

            <View className="flex-row items-center gap-3">
              <Image
                source={require("../assets/images/logo.png")}
                className="w-7 h-7"
                resizeMode="contain"
              />
              <Text className="text-white text-xl font-bold">NirveonX</Text>
            </View>

            <View className="w-8" />
          </View>
        </View>

        {/* Hero Content */}
        <ScrollView
          className="flex-1 px-6"
          contentContainerStyle={{ paddingBottom: 180 }}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            style={{
              opacity: heroOpacity,
              transform: [{ translateY: heroTranslateY }],
            }}
            className="py-12"
          >
            {/* Badge */}
            <View className="self-center mb-8">
              <View className="px-5 py-2.5 rounded-full bg-[#12171F] border border-[#1E2530]">
                <Text className="text-[#9CA3AF] text-xs font-medium tracking-wide">
                  The Operating System for Healthcare
                </Text>
              </View>
            </View>

            {/* Headline */}
            <Text className="text-5xl text-white text-center font-bold mb-4 leading-tight">
              One Chat.{"\n"}
              <Text className="text-[#4ACB8A]">Infinite Care.</Text>
            </Text>

            {/* Subtitle */}
            <Text className="text-base text-[#6B7280] text-center leading-relaxed mb-12 px-2">
              The unified AI interface that connects you to emergency response,
              medical appointments, pharmacy delivery, and specialized care.
            </Text>

            {/* Stats */}
            <View className="flex-row justify-center gap-10 mb-12">
              <View className="items-center">
                <Text className="text-4xl font-bold text-white mb-1">7</Text>
                <Text className="text-xs text-[#6B7280]">Services</Text>
              </View>
              <View className="items-center">
                <Text className="text-4xl font-bold text-white mb-1">1</Text>
                <Text className="text-xs text-[#6B7280]">Interface</Text>
              </View>
              <View className="items-center">
                <Text className="text-4xl font-bold text-white mb-1">0</Text>
                <Text className="text-xs text-[#6B7280]">App Switching</Text>
              </View>
            </View>

            {/* Feature Cards */}
            <View className="gap-4">
              <FeatureCard
                title="AmboRapid"
                description="Emergency care in seconds. GPS-tracked ambulance dispatch."
                icon="🚑"
              />
              <FeatureCard
                title="FastMediX"
                description="Instant doctor appointments. Video consultations available."
                icon="👨‍⚕️"
              />
              <FeatureCard
                title="PharmXPlus"
                description="Medicine delivery to your doorstep. Real-time tracking."
                icon="💊"
              />
              <FeatureCard
                title="NirveonX AI"
                description="24/7 health companion. Mental wellness, elderly care & more."
                icon="🤖"
              />
            </View>
          </Animated.View>
        </ScrollView>

        {/* Input - Fixed at bottom */}
        <Animated.View
          style={{
            transform: [{ translateY: inputTranslateY }],
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
          }}
        >
          <View className="px-5 pb-8 pt-4 bg-[#0A0E14]">
            <View className="relative bg-[#12171F] border border-[#1E2530] rounded-2xl">
              <TextInput
                value={message}
                onChangeText={setMessage}
                placeholder="Ask anything about healthcare..."
                placeholderTextColor="#4B5563"
                multiline
                className="text-white text-base px-5 pt-4 pb-16"
              />

              <View className="absolute bottom-3 left-4 right-4 flex-row justify-between items-center">
                <View className="flex-row items-center gap-4">
                  <Pressable>
                    <FontAwesome5 name="plus" size={18} color="#4B5563" />
                  </Pressable>
                  <Pressable>
                    <MaterialCommunityIcons
                      name="attachment"
                      size={22}
                      color="#4B5563"
                    />
                  </Pressable>
                </View>

                <Pressable
                  onPress={async () => {
                    const text = message.trim();
                    if (!text) return;

                    setMessage("");
                    Keyboard.dismiss();
                    const chatId = await createChat(text);
                    router.push(`/(chat)/${chatId}`);
                  }}
                  className={`rounded-full p-3 ${
                    message.trim() ? "bg-[#4ACB8A]" : "bg-[#1E2530]"
                  }`}
                >
                  <FontAwesome
                    name="send"
                    size={16}
                    color={message.trim() ? "#0A0E14" : "#4B5563"}
                  />
                </Pressable>
              </View>
            </View>
          </View>
        </Animated.View>
      </Animated.View>

      {/* Overlay */}
      {sidebarOpen && (
        <Pressable className="absolute inset-0 z-10" onPress={closeSidebar}>
          <Animated.View
            style={{ opacity: overlayOpacity }}
            className="flex-1 bg-black"
          />
        </Pressable>
      )}
    </View>
  );
};

// Feature Card Component
function FeatureCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: string;
}) {
  return (
    <View className="bg-[#12171F] border border-[#1E2530] rounded-2xl p-5">
      <View className="flex-row items-center gap-3 mb-2">
        <Text className="text-xl">{icon}</Text>
        <Text className="text-white text-base font-semibold">{title}</Text>
      </View>
      <Text className="text-[#6B7280] text-sm leading-relaxed">
        {description}
      </Text>
    </View>
  );
}

export default HomeScreen;