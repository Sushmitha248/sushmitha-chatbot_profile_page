import {
  View,
  Text,
  TextInput,
  Pressable,
  Animated,
  Keyboard,
  Easing,
  Dimensions,
  ScrollView,
  Image,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Entypo from "@expo/vector-icons/Entypo";
import { useKeyboard } from "@/hooks/useKeyboard";
import { useChat } from "@/context/chat/ChatContext";
import { ChatSidebar } from "@/components/sidebar/ChatSidebar";

const { width } = Dimensions.get("window");
const SIDEBAR_WIDTH = width * 0.75;
const CONTENT_SHIFT = SIDEBAR_WIDTH * 0.25;

export default function ChatScreen() {
  const { chatId } = useLocalSearchParams<{ chatId: string }>();

  // CONTEXT
  const {
    messages,
    activeChatId,
    setActiveChat,
    sendMessage,
  } = useChat();

  // LOCAL STATE
  const [message, setMessage] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  // KEYBOARD
  const keyboardHeight = useKeyboard();
  const inputTranslateY = useRef(new Animated.Value(-8)).current;

  // CENTER EMPTY STATE
  const centerTranslateY = useRef(new Animated.Value(0)).current;
  const centerOpacity = useRef(new Animated.Value(1)).current;

  // SIDEBAR ANIMS
  const sidebarX = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;
  const overlayOpacity = useRef(new Animated.Value(0)).current;
  const contentX = useRef(new Animated.Value(0)).current;

  // DATA
  const currentMessages = messages[activeChatId ?? ""] || [];

  // FIXED CONDITION
  const shouldShowCenter =
    currentMessages.length === 0 && message.trim().length === 0;

  // SYNC ROUTE
  useEffect(() => {
    if (chatId) {
      setActiveChat(chatId);

      // RESET CENTER STATE ON NEW CHAT
      centerOpacity.setValue(1);
      centerTranslateY.setValue(0);
      setMessage("");
    }
  }, [chatId]);

  // KEYBOARD ANIMATION
  useEffect(() => {
    Animated.timing(inputTranslateY, {
      toValue: -keyboardHeight,
      duration: 220,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [keyboardHeight]);

  // SIDEBAR CONTROLS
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
    <View className="flex-1 bg-[#121520]">
      {/* SIDEBAR */}
      <ChatSidebar
        sidebarX={sidebarX}
        width={SIDEBAR_WIDTH}
        closeSidebar={closeSidebar}
      />

      {/* MAIN CONTENT */}
      <Animated.View
        style={{ transform: [{ translateX: contentX }] }}
        className="flex-1 bg-[#121520] pt-14"
      >
        {/* HEADER */}
        <View className="flex-row justify-between items-center w-full px-5 mb-4">
          <Pressable onPress={openSidebar}>
            <MaterialCommunityIcons name="menu" size={26} color="white" />
          </Pressable>

          <Text className="text-white text-lg font-secondFont ml-6">
            NirveonX
          </Text>

          <Pressable className="relative">
            <View className="flex-row gap-3 items-center bg-primary-title px-1 py-1 rounded-full">
              <View className="bg-white p-[3px] rounded-full">
                <Image
                  source={require("../../assets/images/logo.png")}
                  className="w-3 h-3"
                  resizeMode="contain"
                />
              </View>
              <Text className="text-black text-[9px] font-secondFont">
                45/100
              </Text>
            </View>

            <View className="absolute -right-3 mt-3">
              <Entypo name="circle-with-plus" size={22} color="white" />
            </View>
          </Pressable>

          <View className="absolute top-12 left-0 right-0 h-[0.1px] bg-gray-600" />
        </View>

        {/* CHAT AREA - Proper keyboard handling */}
        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          className="flex-1"
          keyboardVerticalOffset={0}
        >
          {/* CENTER - Empty state */}
          {shouldShowCenter && (
            <Animated.View
              style={{
                transform: [{ translateY: centerTranslateY }],
                opacity: centerOpacity,
              }}
              className="flex-1 items-center justify-center gap-2 px-6"
            >
              <View className="flex-row items-center bg-secondary px-4 py-2 rounded-2xl">
                <Text className="bg-title text-white text-[10px] font-secondFont">
                  Pro plan
                </Text>
                <Entypo name="dot-single" size={24} color="#525252" />
                <Text className="text-primary-title text-[10px] font-secondFont">
                  Upgrade
                </Text>
              </View>

              <Text className="text-3xl text-white text-center font-titleFont">
                One AI,{" "}
                <Text className="text-primary-title font-titleFont">
                  Infinite care
                </Text>
              </Text>
            </Animated.View>
          )}

          {/* CHAT MESSAGES */}
          {!shouldShowCenter && (
            <ScrollView 
              ref={scrollViewRef}
              className="flex-1 px-4"
              contentContainerStyle={{ paddingBottom: 16, paddingTop: 8 }}
              onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
              showsVerticalScrollIndicator={false}
            >
              {currentMessages.map((msg) => (
                <View
                  key={msg.id}
                  className={`mb-3 ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <View
                    className={`rounded-2xl px-4 py-3 max-w-[85%] ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] bg-[#3B82F6] rounded-br-sm"
                        : "bg-[#1E2235] rounded-bl-sm border border-[#2A2F45]"
                    }`}
                  >
                    <Text className={`text-sm font-secondFont leading-5 ${
                      msg.role === "user" ? "text-white" : "text-gray-200"
                    }`}>
                      {msg.content}
                    </Text>
                  </View>
                </View>
              ))}
            </ScrollView>
          )}

          {/* INPUT - Fixed at bottom */}
          <View className="px-4 pb-6 pt-2 bg-[#121520] border-t border-[#1E2235]">
            <View className="relative bg-[#1B1E2C] rounded-2xl border border-[#2A2F45]">
              <TextInput
                value={message}
                onChangeText={setMessage}
                placeholder="Ask anything about healthcare !"
                placeholderTextColor="#6B7280"
                multiline
                editable={!sidebarOpen}
                onFocus={() => {
                  Animated.timing(centerTranslateY, {
                    toValue: -30,
                    duration: 200,
                    easing: Easing.out(Easing.cubic),
                    useNativeDriver: true,
                  }).start();
                  setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);
                }}
                onBlur={() => {
                  Animated.timing(centerTranslateY, {
                    toValue: 0,
                    duration: 200,
                    easing: Easing.out(Easing.cubic),
                    useNativeDriver: true,
                  }).start();
                }}
                className="text-white text-base px-5 pt-4 pb-14 font-secondFont min-h-[60px] max-h-[120px]"
              />

              <View className="absolute bottom-3 left-5 right-4 flex-row justify-between items-center">
                <View className="flex-row items-center">
                  <Pressable className="p-2">
                    <FontAwesome5 name="plus-square" size={20} color="#6B7280" />
                  </Pressable>
                  <Pressable className="p-2 ml-1">
                    <MaterialCommunityIcons
                      name="shape-square-plus"
                      size={24}
                      color="#6B7280"
                    />
                  </Pressable>
                </View>

                <Pressable
                  onPress={() => {
                    if (!message.trim() || !activeChatId) return;

                    Animated.timing(centerOpacity, {
                      toValue: 0,
                      duration: 150,
                      useNativeDriver: true,
                    }).start();

                    sendMessage(activeChatId, message);
                    setMessage("");
                    Keyboard.dismiss();
                  }}
                  className={`p-3 rounded-full ${message.trim() ? 'bg-[#3B82F6]' : 'bg-[#2A2F45]'}`}
                >
                  <FontAwesome name="send" size={18} color={message.trim() ? "white" : "#6B7280"} />
                </Pressable>
              </View>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Animated.View>

      {/* OVERLAY */}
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
}
