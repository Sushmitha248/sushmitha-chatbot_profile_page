import { View, Text, ScrollView } from 'react-native';

export default function AboutScreen() {
  return (
    <View className="flex-1 bg-background">
      <ScrollView
      
      className="flex-1 px-6 pt-16">
        <Text className="text-3xl font-bold text-white mb-6 font-titleFont">About NirveonX</Text>
        
        <View className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5 mb-4">
          <Text className="text-white text-base font-semibold mb-3 font-secondFont">Our Mission</Text>
          <Text className="text-white/70 font-secondFont leading-relaxed">
            NirveonX is revolutionizing healthcare by providing a unified AI interface that connects you to emergency response, medical appointments, pharmacy delivery, and specialized care—instantly.
          </Text>
        </View>

        <View className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5 mb-4">
          <Text className="text-white text-base font-semibold mb-3 font-secondFont">7 Services, 1 Platform</Text>
          <Text className="text-white/70 font-secondFont leading-relaxed mb-3">
            From emergency ambulance dispatch to mental wellness support, we bring all healthcare services together in one intuitive conversation.
          </Text>
          <Text className="text-primary-title font-secondFont text-sm">
            • AmboRapid • FastMediX • PharmXPlus • HealthMate • GoldenCare • MindEase • PetAI
          </Text>
        </View>

        <View className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-5 mb-4">
          <Text className="text-white text-base font-semibold mb-3 font-secondFont">Version</Text>
          <Text className="text-white/70 font-secondFont">1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}
