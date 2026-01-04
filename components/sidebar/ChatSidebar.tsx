import {
  View,
  Text,
  Pressable,
  Animated,
  ScrollView,
  Image,
  TextInput,
  Keyboard,
} from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { useChat } from "@/context/chat/ChatContext";
import { useAuth } from "@/context/auth/AuthContext";

type Props = {
  sidebarX: Animated.Value;
  width: number;
  closeSidebar: () => void;
};

export function ChatSidebar({
  sidebarX,
  width,
  closeSidebar,
}: Props) {
  const router = useRouter();

  // CONTEXT
  const {
    chats,
    activeChatId,
    setActiveChat,
    createChat,
    renameChat,
    deleteChat,
    archiveChat,
    togglePinChat,
    openCuraForgeX,
    openWellip,
    openPlatform,
  } = useChat();

  const { user, isAuthenticated } = useAuth();

  // REFS
  const chatRefs = useRef<Record<string, any>>({});

  // LOCAL STATE
  const [menuVisible, setMenuVisible] = useState(false);
  const [selectedChat, setSelectedChat] = useState<any>(null);
  const [menuPos, setMenuPos] = useState({ x: 0, y: 0 });

  const [isRenaming, setIsRenaming] = useState(false);
  const [renameValue, setRenameValue] = useState("");

  // USER DATA
  const displayName = isAuthenticated
    ? user?.name || "User"
    : "Unknown";

  const avatarUrl =
    isAuthenticated && (user as any)?.avatarUrl
      ? (user as any).avatarUrl
      : null;

  const isPro = isAuthenticated && (user as any)?.isPro;

  // SORT (PINNED FIRST)
  const sortedChats = [...chats].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return 0;
  });

  // CLOSE ALL FLOATING UI
  const closeAll = () => {
    if (isRenaming && selectedChat) {
      renameChat(
        selectedChat.id,
        renameValue.trim() || selectedChat.title
      );
    }

    setIsRenaming(false);
    setMenuVisible(false);
    setSelectedChat(null);
    Keyboard.dismiss();
  };

  return (
    <>
      {/* SIDEBAR */}
      <Animated.View
        style={{ transform: [{ translateX: sidebarX }], width }}
        className="absolute left-0 top-0 bottom-0 bg-[#0b0d16] z-20"
      >
        {/* TOP SECTION */}
        <View className="pt-14 px-4">
          <Text className="text-white text-xl font-titleFont mb-6">
            NirvoenX
          </Text>

          <SidebarItem
            label="New Chat"
            icon={<Entypo name="plus" size={18} color="white" />}
            onPress={() => {
              const id = createChat();
              closeSidebar();
              router.push(`/(chat)/${id}`);
            }}
          />

          <SidebarItem
            label="CuraForgeX"
            icon={<Entypo name="leaf" size={18} color="#9ca3af" />}
            onPress={() => {
              const id = openCuraForgeX();
              closeSidebar();
              router.push(`/(chat)/${id}`);
            }}
          />

          <SidebarItem
            label="Wellip"
            icon={<Entypo name="heart" size={18} color="#9ca3af" />}
            right={<Text className="text-green-400 text-[10px]">New</Text>}
            onPress={() => {
              const id = openWellip();
              closeSidebar();
              router.push(`/(chat)/${id}`);
            }}
          />

          <SidebarItem
            label="Platform"
            icon={<Entypo name="grid" size={18} color="#9ca3af" />}
            onPress={() => {
              const id = openPlatform();
              closeSidebar();
              router.push(`/(chat)/${id}`);
            }}
          />
        </View>

        {/* CHAT LIST */}
        <View className="mt-6 flex-1">
          <Text className="text-gray-400 text-xs mb-2 px-4">
            Your Chats
          </Text>

          <ScrollView className="px-2">
            {sortedChats.map(chat => {
              const isActive = chat.id === activeChatId;

              return (
                <Pressable
                  key={chat.id}
                  ref={ref => {
                    if (ref) chatRefs.current[chat.id] = ref;
                  }}
                  onPress={() => {
                    if (isRenaming) return;
                    setActiveChat(chat.id);
                    closeSidebar();
                    router.push(`/(chat)/${chat.id}`);
                  }}
                  onLongPress={() => {
                    const ref = chatRefs.current[chat.id];
                    if (!ref) return;

                    ref.measureInWindow(
                      (x: number, y: number, w: number, h: number) => {
                        setMenuPos({ x, y: y + h });
                        setSelectedChat(chat);
                        setMenuVisible(true);
                        setIsRenaming(false);
                      }
                    );
                  }}
                  className={`px-3 py-3 rounded-xl mb-1 ${
                    isActive ? "bg-[#1b1f2e]" : ""
                  }`}
                >
                  {isRenaming && selectedChat?.id === chat.id ? (
                    <TextInput
                      autoFocus
                      value={renameValue}
                      onChangeText={setRenameValue}
                      onSubmitEditing={closeAll}
                      onBlur={closeAll}
                      className="text-white bg-[#121520] px-2 py-1 rounded"
                    />
                  ) : (
                    <View className="flex-row items-center justify-between">
                      <Text
                        numberOfLines={1}
                        className={
                          isActive ? "text-white" : "text-gray-300"
                        }
                      >
                        {chat.title}
                      </Text>

                      {chat.pinned && (
                        <Entypo
                          name="pin"
                          size={14}
                          color="#9ca3af"
                        />
                      )}
                    </View>
                  )}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* FOOTER */}
        <View className="px-4 py-4 border-t border-white/10">
          <Pressable
            onPress={() => {
              closeSidebar();
              router.push("/profile");
            }}
            className="flex-row items-center gap-3"
          >
            {avatarUrl ? (
              <Image
                source={{ uri: avatarUrl }}
                className="w-10 h-10 rounded-full"
              />
            ) : (
              <View className="w-10 h-10 rounded-full bg-[#1b1f2e] items-center justify-center">
                <FontAwesome5
                  name="user"
                  size={16}
                  color="white"
                />
              </View>
            )}

            <View>
              <Text className="text-white">{displayName}</Text>
              {isPro && (
                <Text className="text-green-400 text-xs">
                  Pro
                </Text>
              )}
            </View>
          </Pressable>
        </View>
      </Animated.View>

      {/* GLOBAL OUTSIDE TAP */}
      {(menuVisible || isRenaming) && (
        <Pressable
          style={{ position: "absolute", inset: 0, zIndex: 25 }}
          onPress={closeAll}
        />
      )}

      {/* CONTEXT MENU */}
      {menuVisible && selectedChat && (
        <View
          style={{
            position: "absolute",
            top: menuPos.y + 4,
            left: 40,
            width: 180,
            zIndex: 30,
          }}
          className="bg-[#121520] rounded-lg border border-white/10 p-1"
        >
          <MenuItem
            icon="edit"
            label="Rename"
            onPress={() => {
              setRenameValue(selectedChat.title);
              setIsRenaming(true);
              setMenuVisible(false);
            }}
          />

          <MenuItem
            icon="pin"
            label={selectedChat.pinned ? "Unpin" : "Pin"}
            onPress={() => {
              togglePinChat(selectedChat.id);
              setMenuVisible(false);
            }}
          />

          <MenuItem
            icon="archive"
            label="Archive"
            onPress={() => {
              archiveChat(selectedChat.id);
              setMenuVisible(false);
            }}
          />

          <MenuItem
            icon="trash"
            label="Delete"
            danger
            onPress={() => {
              deleteChat(selectedChat.id);
              setMenuVisible(false);
            }}
          />
        </View>
      )}
    </>
  );
}

// REUSABLE COMPONENTS

function SidebarItem({
  label,
  onPress,
  icon,
  right,
}: {
  label: string;
  onPress?: () => void;
  icon?: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center justify-between px-2 py-3 rounded-xl"
    >
      <View className="flex-row items-center gap-3">
        {icon}
        <Text className="text-white">{label}</Text>
      </View>
      {right}
    </Pressable>
  );
}

function MenuItem({
  icon,
  label,
  onPress,
  danger,
}: {
  icon: keyof typeof Entypo.glyphMap;
  label: string;
  onPress: () => void;
  danger?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center gap-3 px-3 py-2 rounded-md"
    >
      <Entypo
        name={icon}
        size={16}
        color={danger ? "#ef4444" : "#e5e7eb"}
      />
      <Text className={danger ? "text-red-500" : "text-white"}>
        {label}
      </Text>
    </Pressable>
  );
}
