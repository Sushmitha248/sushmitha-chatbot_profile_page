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
import Ionicons from "@expo/vector-icons/Ionicons";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import { useChat } from "@/context/chat/ChatContext";
import { useAuth } from "@/context/auth/AuthContext";

type Props = {
  sidebarX: Animated.Value;
  width: number;
  closeSidebar: () => void;
};

export function ChatSidebar({ sidebarX, width, closeSidebar }: Props) {
  const router = useRouter();

  // Context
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

  // Refs
  const chatRefs = useRef<Record<string, any>>({});

  // Local state
  const [menuVisible, setMenuVisible] = useState(false);
  const [selectedChat, setSelectedChat] = useState<any>(null);
  const [menuPos, setMenuPos] = useState({ x: 0, y: 0 });
  const [isRenaming, setIsRenaming] = useState(false);
  const [renameValue, setRenameValue] = useState("");

  // User data
  const displayName = isAuthenticated 
    ? (user?.name || user?.firstName || user?.email?.split("@")[0] || "User") 
    : "Guest";
  const avatarLetter = displayName.charAt(0).toUpperCase();
  const userPlan = user?.plan || "free";

  // Sort (pinned first)
  const sortedChats = [...chats].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return 0;
  });

  // Close all floating UI
  const closeAll = () => {
    if (isRenaming && selectedChat) {
      renameChat(selectedChat.id, renameValue.trim() || selectedChat.title);
    }
    setIsRenaming(false);
    setMenuVisible(false);
    setSelectedChat(null);
    Keyboard.dismiss();
  };

  return (
    <>
      {/* Sidebar */}
      <Animated.View
        style={{ transform: [{ translateX: sidebarX }], width }}
        className="absolute left-0 top-0 bottom-0 bg-[#080B10] z-20 border-r border-[#1E2530]"
      >
        {/* Header */}
        <View className="pt-14 px-5 pb-4 border-b border-[#1E2530]">
          <View className="flex-row items-center gap-3">
            <Image
              source={require("../../assets/images/logo.png")}
              className="w-8 h-8"
              resizeMode="contain"
            />
            <Text className="text-white text-xl font-bold">NirveonX</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <View className="px-4 py-4">
          <SidebarItem
            label="New Chat"
            icon={<Entypo name="plus" size={18} color="#4ACB8A" />}
            onPress={async () => {
              closeSidebar();
              const id = await createChat();
              router.push(`/(chat)/${id}`);
            }}
            highlight
          />

          <View className="h-3" />

          <SidebarItem
            label="CuraForgeX"
            icon={<Ionicons name="leaf" size={18} color="#6B7280" />}
            onPress={async () => {
              closeSidebar();
              const id = await openCuraForgeX();
              router.push(`/(chat)/${id}`);
            }}
          />

          <SidebarItem
            label="Wellip"
            icon={<Ionicons name="heart" size={18} color="#6B7280" />}
            badge="New"
            onPress={async () => {
              closeSidebar();
              const id = await openWellip();
              router.push(`/(chat)/${id}`);
            }}
          />

          <SidebarItem
            label="Platform"
            icon={<Ionicons name="grid" size={18} color="#6B7280" />}
            onPress={async () => {
              closeSidebar();
              const id = await openPlatform();
              router.push(`/(chat)/${id}`);
            }}
          />
        </View>

        {/* Chat List */}
        <View className="flex-1 border-t border-[#1E2530]">
          <Text className="text-[#6B7280] text-xs uppercase tracking-wider px-5 py-3">
            Your Chats
          </Text>

          <ScrollView className="px-3" showsVerticalScrollIndicator={false}>
            {sortedChats.map((chat) => {
              const isActive = chat.id === activeChatId;

              return (
                <Pressable
                  key={chat.id}
                  ref={(ref) => {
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
                  className={`px-4 py-3 rounded-xl mb-1 ${
                    isActive ? "bg-[#12171F]" : ""
                  }`}
                >
                  {isRenaming && selectedChat?.id === chat.id ? (
                    <TextInput
                      autoFocus
                      value={renameValue}
                      onChangeText={setRenameValue}
                      onSubmitEditing={closeAll}
                      onBlur={closeAll}
                      className="text-white bg-[#0A0E14] px-3 py-2 rounded-lg border border-[#1E2530]"
                    />
                  ) : (
                    <View className="flex-row items-center justify-between">
                      <Text
                        numberOfLines={1}
                        className={`flex-1 ${
                          isActive ? "text-white" : "text-[#9CA3AF]"
                        }`}
                      >
                        {chat.title}
                      </Text>

                      {chat.pinned && (
                        <Ionicons name="pin" size={14} color="#6B7280" />
                      )}
                    </View>
                  )}
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* Footer */}
        <View className="px-5 py-5 border-t border-[#1E2530]">
          <Pressable
            onPress={() => {
              closeSidebar();
              router.push("/profile");
            }}
            className="flex-row items-center gap-3"
          >
            <View className="w-10 h-10 rounded-full bg-[#12171F] border border-[#4ACB8A] items-center justify-center">
              <Text className="text-[#4ACB8A] font-bold">{avatarLetter}</Text>
            </View>
            <View className="flex-1">
              <Text className="text-white font-medium">{displayName}</Text>
              <Text className="text-[#6B7280] text-xs capitalize">{userPlan} plan</Text>
            </View>
            <Ionicons name="settings-outline" size={20} color="#6B7280" />
          </Pressable>
        </View>
      </Animated.View>

      {/* Outside tap */}
      {(menuVisible || isRenaming) && (
        <Pressable
          style={{ position: "absolute", inset: 0, zIndex: 25 }}
          onPress={closeAll}
        />
      )}

      {/* Context Menu */}
      {menuVisible && selectedChat && (
        <View
          style={{
            position: "absolute",
            top: menuPos.y + 4,
            left: 50,
            width: 180,
            zIndex: 30,
          }}
          className="bg-[#12171F] rounded-xl border border-[#1E2530] p-2"
        >
          <MenuItem
            icon="create-outline"
            label="Rename"
            onPress={() => {
              setRenameValue(selectedChat.title);
              setIsRenaming(true);
              setMenuVisible(false);
            }}
          />
          <MenuItem
            icon="pin-outline"
            label={selectedChat.pinned ? "Unpin" : "Pin"}
            onPress={() => {
              togglePinChat(selectedChat.id);
              setMenuVisible(false);
            }}
          />
          <MenuItem
            icon="archive-outline"
            label="Archive"
            onPress={() => {
              archiveChat(selectedChat.id);
              setMenuVisible(false);
            }}
          />
          <MenuItem
            icon="trash-outline"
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

// Sidebar Item Component
function SidebarItem({
  label,
  onPress,
  icon,
  badge,
  highlight,
}: {
  label: string;
  onPress?: () => void;
  icon?: React.ReactNode;
  badge?: string;
  highlight?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`flex-row items-center justify-between px-4 py-3 rounded-xl ${
        highlight ? "bg-[#4ACB8A]/10 border border-[#4ACB8A]/20" : ""
      }`}
    >
      <View className="flex-row items-center gap-3">
        {icon}
        <Text className={highlight ? "text-[#4ACB8A] font-medium" : "text-[#E5E7EB]"}>
          {label}
        </Text>
      </View>
      {badge && (
        <View className="bg-[#4ACB8A] px-2 py-0.5 rounded-full">
          <Text className="text-[#0A0E14] text-[10px] font-semibold">{badge}</Text>
        </View>
      )}
    </Pressable>
  );
}

// Menu Item Component
function MenuItem({
  icon,
  label,
  onPress,
  danger,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  danger?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center gap-3 px-3 py-3 rounded-lg"
    >
      <Ionicons
        name={icon}
        size={18}
        color={danger ? "#EF4444" : "#E5E7EB"}
      />
      <Text className={danger ? "text-[#EF4444]" : "text-white"}>{label}</Text>
    </Pressable>
  );
}
