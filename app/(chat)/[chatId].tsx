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
  StatusBar,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Entypo from "@expo/vector-icons/Entypo";
import { useChat } from "@/context/chat/ChatContext";
import { ChatSidebar } from "@/components/sidebar/ChatSidebar";
import Markdown from "react-native-markdown-display";

const { width, height } = Dimensions.get("window");
const SIDEBAR_WIDTH = width * 0.78;
const CONTENT_SHIFT = SIDEBAR_WIDTH * 0.25;

export default function ChatScreen() {
  const { chatId } = useLocalSearchParams<{ chatId: string }>();

  // Context
  const { messages, activeChatId, setActiveChat, sendMessage } = useChat();

  // Local state
  const [message, setMessage] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  // Center empty state
  const centerOpacity = useRef(new Animated.Value(1)).current;

  // Sidebar anims
  const sidebarX = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;
  const overlayOpacity = useRef(new Animated.Value(0)).current;
  const contentX = useRef(new Animated.Value(0)).current;

  // Data
  const currentMessages = messages[activeChatId ?? ""] || [];
  const shouldShowCenter = currentMessages.length === 0;

  // Sync route
  useEffect(() => {
    if (chatId) {
      setActiveChat(chatId);
      centerOpacity.setValue(1);
      setMessage("");
    }
  }, [chatId]);

  // Keyboard listeners
  useEffect(() => {
    const showSub = Keyboard.addListener("keyboardDidShow", () => {
      setKeyboardVisible(true);
      setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);
    });
    const hideSub = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardVisible(false);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  // Sidebar controls
  const openSidebar = () => {
    setSidebarOpen(true);
    Keyboard.dismiss();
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

  const handleSend = () => {
    if (!message.trim() || !activeChatId) return;

    Animated.timing(centerOpacity, {
      toValue: 0,
      duration: 150,
      useNativeDriver: true,
    }).start();

    sendMessage(activeChatId, message);
    setMessage("");
    Keyboard.dismiss();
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
        className="flex-1"
      >
        {/* Header */}
        <View className="pt-14 px-5 pb-4 bg-[#0A0E14] border-b border-[#1E2530]">
          <View className="flex-row items-center justify-between">
            <Pressable onPress={openSidebar} className="p-1">
              <MaterialCommunityIcons name="menu" size={26} color="#fff" />
            </Pressable>

            <View className="flex-row items-center gap-2">
              <Image
                source={require("../../assets/images/logo.png")}
                className="w-6 h-6"
                resizeMode="contain"
              />
              <Text className="text-white text-lg font-semibold">NirveonX</Text>
            </View>

            <Pressable className="p-1">
              <Entypo name="dots-three-vertical" size={20} color="#6B7280" />
            </Pressable>
          </View>
        </View>

        {/* Chat Area with KeyboardAvoidingView */}
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
          keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
        >
          <View style={{ flex: 1 }}>
            {/* Empty State */}
            {shouldShowCenter && !keyboardVisible && (
              <Animated.View
                style={{ opacity: centerOpacity }}
                className="flex-1 items-center justify-center gap-4 px-8"
              >
                <Image
                  source={require("../../assets/images/logo.png")}
                  className="w-16 h-16 mb-2"
                  resizeMode="contain"
                />
                <Text className="text-3xl text-white text-center font-bold">
                  One AI, <Text className="text-[#4ACB8A]">Infinite care</Text>
                </Text>
                <Text className="text-[#6B7280] text-center text-sm">
                  Ask me anything about healthcare
                </Text>
              </Animated.View>
            )}

            {/* Messages */}
            {(!shouldShowCenter || keyboardVisible) && (
              <ScrollView
                ref={scrollViewRef}
                className="flex-1 px-5"
                contentContainerStyle={{ 
                  paddingVertical: 20,
                  flexGrow: 1,
                }}
                onContentSizeChange={() =>
                  scrollViewRef.current?.scrollToEnd({ animated: true })
                }
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              >
                {currentMessages.map((msg) => (
                  <View
                    key={msg.id}
                    className={`mb-4 ${
                      msg.role === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <View
                      className={`rounded-2xl px-4 py-3 max-w-[85%] ${
                        msg.role === "user"
                          ? "bg-[#4ACB8A] rounded-br-md"
                          : "bg-[#12171F] border border-[#1E2530] rounded-bl-md"
                      }`}
                    >
                      <Markdown
                        style={{
                          body: {
                            color: msg.role === "user" ? "#0A0E14" : "#E5E7EB",
                            fontSize: 14,
                            lineHeight: 22,
                          },
                          strong: {
                            fontWeight: "700",
                            color: msg.role === "user" ? "#0A0E14" : "#fff",
                          },
                          paragraph: {
                            marginTop: 0,
                            marginBottom: 8,
                          },
                        }}
                      >
                        {msg.content}
                      </Markdown>
                    </View>
                  </View>
                ))}
              </ScrollView>
            )}

            {/* Input - Now inside KeyboardAvoidingView */}
            <View className="px-5 pb-6 pt-3 bg-[#0A0E14] border-t border-[#1E2530]">
              <View className="relative bg-[#12171F] rounded-2xl border border-[#1E2530]">
                <TextInput
                  value={message}
                  onChangeText={setMessage}
                  placeholder="Ask anything about healthcare..."
                  placeholderTextColor="#4B5563"
                  multiline
                  editable={!sidebarOpen}
                  className="text-white text-base px-5 pt-4 pb-14 min-h-[56px] max-h-[120px]"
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
                    onPress={handleSend}
                    className={`p-3 rounded-full ${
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
          </View>
        </KeyboardAvoidingView>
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
}
