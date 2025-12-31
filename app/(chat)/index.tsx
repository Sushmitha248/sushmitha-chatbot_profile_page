import { View, Text, Pressable, FlatList } from "react-native";
import { useRouter } from "expo-router";

const chats = [
  { id: "1", title: "Health tips for winter" },
  { id: "2", title: "Workout & diet plan" },
  { id: "3", title: "Mental health advice" },
];

export default function ChatList() {
  const router = useRouter();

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
            onPress={() =>
              router.push({
                pathname: "/(chat)/[chatId]",
                params: { chatId: item.id },
              })
            }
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
