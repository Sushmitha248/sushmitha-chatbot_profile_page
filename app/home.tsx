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
} from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useEffect, useRef, useState } from "react";
import { useKeyboard } from "../hooks/useKeyboard";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");
const SIDEBAR_WIDTH = width * 0.75;
const CONTENT_SHIFT = SIDEBAR_WIDTH * 0.25;

/* dummy chat titles */
const chats = [
  { id: "1", title: "Health tips for winter" },
  { id: "2", title: "Workout & diet plan" },
  { id: "3", title: "Mental health advice" },
];

const HomeScreen = () => {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Keyboard
  const keyboardHeight = useKeyboard();

  // Animations
  const inputTranslateY = useRef(new Animated.Value(-8)).current;
  const centerTranslateY = useRef(new Animated.Value(0)).current;

  const sidebarX = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;
  const overlayOpacity = useRef(new Animated.Value(0)).current;
  const contentX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(inputTranslateY, {
        toValue: -keyboardHeight,
        duration: 220,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(centerTranslateY, {
        toValue: -keyboardHeight * 0.3,
        duration: 220,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [keyboardHeight]);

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
      <Animated.View
        style={{
          transform: [{ translateX: sidebarX }],
          width: SIDEBAR_WIDTH,
        }}
        className="absolute left-0 top-0 bottom-0 bg-[#0b0d16] pt-20 px-4 z-20"
      >
        <Text className="text-white text-lg mb-4 font-titleFont">
          Chats
        </Text>

        {chats.map((chat) => (
          <Pressable
            key={chat.id}
            className="py-3 border-b border-gray-700"
            onPress={() => {
              closeSidebar();
              router.push({
                pathname: "/(chat)/[chatId]",
                params: { chatId: chat.id },
              });
            }}
          >
            <Text className="text-white font-secondFont">
              {chat.title}
            </Text>
          </Pressable>
        ))}

        <Pressable
          className="mt-auto flex-row items-center py-4"
          onPress={() => {
            closeSidebar();
            router.push("/profile");
          }}
        >
          <FontAwesome5 name="user-circle" size={22} color="white" />
          <Text className="text-white ml-3 font-secondFont">
            Profile
          </Text>
        </Pressable>
      </Animated.View>

      {/* MAIN CONTENT */}
      <Animated.View
        style={{ transform: [{ translateX: contentX }] }}
        className="flex-1 bg-background pt-14"
      >
        {/* HEADER */}
        <View className="flex-row justify-between items-center w-full px-5">
          <Pressable onPress={openSidebar}>
            <MaterialCommunityIcons
              name="menu"
              size={26}
              color="white"
            />
          </Pressable>

          <Text className="text-white text-lg font-secondFont ml-6">
            NirvoenX
          </Text>

          <Pressable className="relative">
            <View className="flex-row gap-3 items-center bg-primary-title px-1 py-1 rounded-full">
              <View className="bg-white p-[3px] rounded-full">
                <Image
                  source={require("../assets/images/logo.png")}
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
        </View>

        {/* CENTER CONTENT */}
        <Animated.View
          style={{ transform: [{ translateY: centerTranslateY }] }}
          className="flex-1 items-center justify-center gap-4 px-6 mb-36"
        >
          <View className="flex-row items-center gap-2 bg-secondary px-4 py-2 rounded-2xl">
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

        {/* INPUT */}
        <Animated.View
          style={{
            transform: [{ translateY: inputTranslateY }],
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
          }}
        >
          <View className="px-4 pb-6 mb-6 bg-background">
            <View className="relative bg-secondary rounded-xl">
              <TextInput
                value={message}
                onChangeText={setMessage}
                placeholder="Ask Anything About Healthcare!"
                placeholderTextColor="gray"
                multiline
                className="text-white text-base px-5 pt-4 pb-16"
              />

              <View className="absolute bottom-3 left-4 right-4 flex-row justify-between">
                <View className="flex-row items-center">
                  <FontAwesome5 name="plus-square" size={22} color="gray" />
                  <MaterialCommunityIcons
                    name="shape-square-plus"
                    size={26}
                    color="gray"
                    style={{ marginLeft: 12 }}
                  />
                </View>

                <Pressable
                  onPress={() => {
                    if (!message.trim()) return;
                    setMessage("");
                    Keyboard.dismiss();
                  }}
                >
                  <FontAwesome name="send" size={22} color="white" />
                </Pressable>
              </View>
            </View>
          </View>
        </Animated.View>
      </Animated.View>

      {/* GREY OVERLAY ON MOVED SCREEN */}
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