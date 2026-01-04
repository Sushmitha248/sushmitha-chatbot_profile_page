import { View, Text, Pressable, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { useChat } from "@/context/chat/ChatContext";

export default function ChatList() {
  const router = useRouter();
  const { chats, setActiveChat } = useChat();

  return (
    <View className="flex-1 bg-background px-4 pt-12">
      <Text className="text-white text-xl font-titleFont mb-6">
        Chats
      </Text>

      <FlatList
        data={chats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            className="py-4 border-b border-gray-700"
            onPress={() => {
              setActiveChat(item.id);
              router.push(`/(chat)/${item.id}`);
            }}
          >
            <Text className="text-white font-secondFont">
              {item.title}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}
