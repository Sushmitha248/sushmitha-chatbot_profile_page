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
const SIDEBAR_WIDTH = width * 0.75;
const CONTENT_SHIFT = SIDEBAR_WIDTH * 0.25;

const HomeScreen = () => {
  const [message, setMessage] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // KEYBOARD
  const keyboardHeight = useKeyboard();

  // CREATE CHAT
  const router = useRouter();
  const { createChat } = useChat();

  // ANIMATIONS
  const inputTranslateY = useRef(new Animated.Value(-8)).current;
  const heroOpacity = useRef(new Animated.Value(0)).current;
  const heroTranslateY = useRef(new Animated.Value(30)).current;

  const sidebarX = useRef(
    new Animated.Value(-SIDEBAR_WIDTH)
  ).current;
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

  // SIDEBAR HANDLERS
  const openSidebar = () => {
    setSidebarOpen(true);
    Animated.parallel([
      Animated.timing(sidebarX, {
        toValue: 0,
        duration: 260,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(contentX, {
        toValue: CONTENT_SHIFT,
        duration: 260,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(overlayOpacity, {
        toValue: 0.5,
        duration: 260,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const closeSidebar = () => {
    Animated.parallel([
      Animated.timing(sidebarX, {
        toValue: -SIDEBAR_WIDTH,
        duration: 220,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(contentX, {
        toValue: 0,
        duration: 220,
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
    <View className="flex-1 bg-background">
      {/* SIDEBAR */}
      <ChatSidebar
        sidebarX={sidebarX}
        width={SIDEBAR_WIDTH}
        closeSidebar={closeSidebar}
      />

      {/* MAIN CONTENT */}
      <Animated.View
        style={{ transform: [{ translateX: contentX }] }}
        className="flex-1 pt-14"
      >
        {/* HEADER - Glassmorphic */}
        <View className="px-5 pb-4">
          <View className="flex-row justify-between items-center">
            <Pressable onPress={openSidebar}>
              <MaterialCommunityIcons
                name="menu"
                size={26}
                color="white"
              />
            </Pressable>

            <View className="flex-row items-center gap-2">
              <View className="bg-white/5 p-1 rounded-full border border-white/10">
                <Image
                  source={require("../assets/images/logo.png")}
                  className="w-6 h-6"
                  resizeMode="contain"
                />
              </View>
              <Text className="text-white text-xl font-bold font-secondFont">
                NirveonX
              </Text>
            </View>

            <Pressable className="relative">
              <View className="flex-row gap-2 items-center bg-primary-title/10 px-3 py-2 rounded-full border border-primary-title/20">
                <View className="bg-primary-title p-[2px] rounded-full">
                  <Image
                    source={require("../assets/images/logo.png")}
                    className="w-2.5 h-2.5"
                    resizeMode="contain"
                  />
                </View>
                <Text className="text-white text-[10px] font-semibold font-secondFont">
                  45/100
                </Text>
              </View>

              <View className="absolute -right-2 -top-1">
                <Entypo
                  name="circle-with-plus"
                  size={18}
                  color="#4ACB8A"
                />
              </View>
            </Pressable>
          </View>
        </View>

        {/* HERO CONTENT */}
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
            className="flex-1 justify-center py-16"
          >
            {/* Badge */}
            <View className="self-center mb-6">
              <View className="px-4 py-2 rounded-full bg-white/5 border border-white/10">
                <Text className="text-white/80 text-xs font-medium font-secondFont">
                  The Operating System for Healthcare
                </Text>
              </View>
            </View>

            {/* Main Headline */}
            <Text className="text-5xl text-white text-center font-bold font-titleFont mb-4 leading-tight">
              One Chat.{"\n"}
              <Text className="text-primary-title">Infinite Care.</Text>
            </Text>

            {/* Subtitle */}
            <Text className="text-lg text-white/70 text-center font-secondFont leading-relaxed mb-10 px-4">
              The unified AI interface that connects you to emergency response, medical appointments, pharmacy delivery, and specialized care—instantly.
            </Text>

            {/* Stats Grid */}
            <View className="flex-row justify-center gap-8 mb-10">
              <View className="items-center">
                <Text className="text-4xl font-bold text-white mb-1 font-titleFont">7</Text>
                <Text className="text-xs text-white/50 font-secondFont">Services</Text>
              </View>
              <View className="items-center">
                <Text className="text-4xl font-bold text-white mb-1 font-titleFont">1</Text>
                <Text className="text-xs text-white/50 font-secondFont">Interface</Text>
              </View>
              <View className="items-center">
                <Text className="text-4xl font-bold text-white mb-1 font-titleFont">0</Text>
                <Text className="text-xs text-white/50 font-secondFont">App Switching</Text>
              </View>
            </View>

            {/* Feature Cards */}
            <View className="gap-4 mt-8">
              <View className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5">
                <Text className="text-white text-base font-semibold mb-2 font-secondFont">AmboRapid</Text>
                <Text className="text-white/60 text-sm font-secondFont">Emergency care in seconds. GPS-tracked ambulance dispatch.</Text>
              </View>
              
              <View className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5">
                <Text className="text-white text-base font-semibold mb-2 font-secondFont">FastMediX</Text>
                <Text className="text-white/60 text-sm font-secondFont">Instant doctor appointments. Video consultations available.</Text>
              </View>
              
              <View className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5">
                <Text className="text-white text-base font-semibold mb-2 font-secondFont">PharmXPlus</Text>
                <Text className="text-white/60 text-sm font-secondFont">Medicine delivery to your doorstep. Real-time tracking.</Text>
              </View>

              <View className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5">
                <Text className="text-white text-base font-semibold mb-2 font-secondFont">NirveonX AI</Text>
                <Text className="text-white/60 text-sm font-secondFont">24/7 health companion. Mental wellness, elderly care & more.</Text>
              </View>
            </View>
          </Animated.View>
        </ScrollView>

        {/* INPUT - Fixed at bottom */}
        <Animated.View
          style={{
            transform: [{ translateY: inputTranslateY }],
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
          }}
        >
          <View className="px-4 pb-6 mb-2 bg-background">
            <View className="relative bg-white/[0.05] border border-white/[0.08] rounded-2xl">
              <TextInput
                value={message}
                onChangeText={setMessage}
                placeholder="Ask Anything About Healthcare!"
                placeholderTextColor="rgba(255, 255, 255, 0.4)"
                multiline
                className="text-white text-base px-5 pt-4 pb-16 font-secondFont"
              />

              <View className="absolute bottom-3 left-4 right-4 flex-row justify-between items-center">
                <View className="flex-row items-center gap-3">
                  <FontAwesome5
                    name="plus-square"
                    size={20}
                    color="rgba(255, 255, 255, 0.4)"
                  />
                  <MaterialCommunityIcons
                    name="shape-square-plus"
                    size={24}
                    color="rgba(255, 255, 255, 0.4)"
                  />
                </View>

                <Pressable
                  onPress={() => {
                    const text = message.trim();
                    if (!text) return;

                    const chatId = createChat(text);

                    setMessage("");
                    Keyboard.dismiss();

                    router.push(`/(chat)/${chatId}`);
                  }}
                  className="bg-primary-title rounded-full p-3"
                >
                  <FontAwesome
                    name="send"
                    size={16}
                    color="#0A0A0A"
                  />
                </Pressable>
              </View>
            </View>
          </View>
        </Animated.View>
      </Animated.View>

      {/* OVERLAY */}
      {sidebarOpen && (
        <Pressable
          className="absolute inset-0 z-10"
          onPress={closeSidebar}
        >
          <Animated.View
            style={{ opacity: overlayOpacity }}
            className="flex-1 bg-black"
          />
        </Pressable>
      )}
    </View>
  );
};

export default HomeScreen;